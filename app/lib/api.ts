import { ref, query, get, child, set, limitToFirst, limitToLast, orderByKey, orderByChild, startAfter, endBefore, startAt, endAt } from "firebase/database";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, signOut } from "firebase/auth";
import { auth, db } from "./firebase";
import { toast } from 'sonner';
import type { Nanny } from "~/types/nanny";

export async function getNannies(PER_PAGE: number, filter: string | null, last?: Nanny | null): Promise<Nanny[]> {
  try {
    let q;
    const dbRef = ref(db, 'nannies');
    const hasLast = last !== null && last !== undefined;

    switch (filter) {
      case 'z to a':
        q = hasLast ? query(dbRef, orderByChild('name'), endBefore(last.name, last.id), limitToLast(PER_PAGE))
          : query(dbRef, orderByChild('name'), limitToLast(PER_PAGE))
        break
      case 'less than 10':
        q = hasLast ? query(dbRef, orderByChild('price_per_hour'), startAfter(last.price_per_hour, last.id), endAt(10), limitToFirst(PER_PAGE))
          : query(dbRef, orderByChild('price_per_hour'), endAt(10), limitToFirst(PER_PAGE));
        break
      case 'greater than 10':
        q = hasLast ? query(dbRef, orderByChild('price_per_hour'), startAfter(last.price_per_hour, last.id), limitToFirst(PER_PAGE))
          : query(dbRef, orderByChild('price_per_hour'), startAt(10), limitToFirst(PER_PAGE));
        break
      case 'popular':
        q = hasLast ? query(dbRef, orderByChild('rating'), startAfter(last.rating, last.id), limitToFirst(PER_PAGE))
          : query(dbRef, orderByChild('rating'), startAt(4.5), limitToFirst(PER_PAGE));
        break
      case 'not popular':
        q = hasLast ? query(dbRef, orderByChild('rating'), startAfter(last.rating, last.id), endAt(4.4), limitToFirst(PER_PAGE))
          : query(dbRef, orderByChild('rating'), endAt(4.4), limitToFirst(PER_PAGE));
        break
      case 'show all':
        q = hasLast ? query(dbRef, orderByKey(), startAfter(last.id ?? ''), limitToFirst(PER_PAGE))
          : query(dbRef, orderByKey(), limitToFirst(PER_PAGE));
        break
      default:
        q = hasLast ? query(dbRef, orderByChild('name'), startAfter(last.name, last.id), limitToFirst(PER_PAGE))
          : query(dbRef, orderByChild('name'), limitToFirst(PER_PAGE));
    }

    const snapshot = await get(q);
    if (!snapshot.exists()) {
      toast.error("Data not found");
      return []
    };

    const items: Nanny[] = [];

    snapshot.forEach((child) => { items.push({ id: child.key, ...child.val() } as Nanny); });

    if (filter === 'z to a') items.reverse();

    return items;
    
    } catch (error) {
      toast.error("Something went wrong")
      return []
    };
};

export async function registerUser(email: string, password: string, name: string) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName: name });
  return credential.user;
}

export async function loginUser(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

export async function logoutUser() {
  await signOut(auth);
}

export async function getFavoriteIndexes(userId: string): Promise<string[]> {
  const snapshot = await get(ref(db, `users/${userId}/favorites`));
  if (!snapshot.exists()) return [];
  const favorites = snapshot.val();
  return Array.isArray(favorites) ? favorites : Object.values(favorites);
}

export async function toggleFavoriteIndex(userId: string, nannyId: string): Promise<string[]> {
  const currentIds = await getFavoriteIndexes(userId);
  const updatedIds = currentIds.includes(nannyId)
    ? currentIds.filter((id) => id !== nannyId)
    : [...currentIds, nannyId];

  await set(ref(db, `users/${userId}/favorites`), updatedIds);
  return updatedIds;
}

export async function getFavoriteNannies(
  ids: string[],
  perPage: number,
  filter: string | null,
  page = 1
): Promise<{ items: Nanny[]; hasMore: boolean }> {
  if (ids.length === 0) return { items: [], hasMore: false };

  const nanniesRef = ref(db, "nannies");
  const snapshots = await Promise.all(ids.map((id) => get(child(nanniesRef, id))));
  let items = snapshots.flatMap((snapshot) =>
    snapshot.exists() ? [{ id: snapshot.key, ...snapshot.val() } as Nanny] : []
  );

  switch (filter) {
    case "z to a":
      items.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "less than 10":
      items = items.filter((nanny) => nanny.price_per_hour <= 10).sort((a, b) => a.price_per_hour - b.price_per_hour);
      break;
    case "greater than 10":
      items = items.filter((nanny) => nanny.price_per_hour >= 10).sort((a, b) => a.price_per_hour - b.price_per_hour);
      break;
    case "popular":
      items = items.filter((nanny) => nanny.rating >= 4.5).sort((a, b) => a.rating - b.rating);
      break;
    case "not popular":
      items = items.filter((nanny) => nanny.rating <= 4.4).sort((a, b) => a.rating - b.rating);
      break;
    case "show all":
      break;
    default:
      items.sort((a, b) => a.name.localeCompare(b.name));
  }

  const paginated = items.slice(0, page * perPage);
  return { items: paginated, hasMore: paginated.length < items.length };
}