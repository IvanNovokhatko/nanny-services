interface LoadMoreProps {
  onLoadMore: () => void; 
  isLoading: boolean;
}

export default function LoadMore({ onLoadMore, isLoading }: LoadMoreProps) {
  return (
    <button
      type="button"
      onClick={onLoadMore}
      className="flex justify-center items-center mx-auto w-full max-w-[159px] h-12 font-medium leading-[1.25] text-bg-secondary bg-tomato border border-transparent rounded-[30px] hover:bg-bg-secondary hover:text-tomato hover:border-tomato focus:bg-bg-secondary focus:text-tomato focus:border-tomato active:bg-bg-secondary active:text-tomato active:border-tomato transition-colors duration-250 ease-in-out"
    >
      {isLoading ? "Loading..." : "Load more"}
    </button>
  );
}