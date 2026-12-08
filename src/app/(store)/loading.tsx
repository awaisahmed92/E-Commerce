export default function StoreLoading() {
  return (
    <div className="bg-white" role="status" aria-label="Loading">
      <div className="container-x py-10 sm:py-14">
        <div className="h-9 w-56 animate-pulse rounded-full bg-[#ffd8c5]" />
        <div className="mt-4 h-4 w-full max-w-md animate-pulse rounded-full bg-[#f3e6d4]" />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="animate-pulse">
              <div className="aspect-square bg-[#f6efe8]" />
              <div className="mt-3 h-3 w-3/4 rounded-full bg-[#f3e6d4]" />
              <div className="mt-2 h-3 w-1/3 rounded-full bg-[#ffd8c5]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
