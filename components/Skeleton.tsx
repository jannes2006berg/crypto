export function SkeletonGrid() { return <div className="grid gap-4 md:grid-cols-3">{[1,2,3].map((i)=><div key={i} className="skeleton h-32 rounded-3xl" />)}</div> }
