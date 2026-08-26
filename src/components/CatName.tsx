export default function CatName({ name }: { name: string }) {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
      <h1 className="text-3xl font-bold relative before:absolute before:bg-linear-to-l before:to-amber-500 before:from-amber-300 before:rounded-full before:w-25 before:h-2 before:-bottom-2">
        {name}
      </h1>
    </div>
  );
}
