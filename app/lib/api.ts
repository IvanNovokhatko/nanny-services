import { ref, query, get, limitToFirst, limitToLast, orderByKey, orderByChild, startAfter, endBefore, startAt, endAt } from "firebase/database";
import { db } from "./firebase";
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