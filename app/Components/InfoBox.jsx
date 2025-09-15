export default function InfoBox() {
  return (
    <div className="py-6 gap-6 flex flex-col text-center px-6 lg:px-0">
      <div className="mx-6 flex flex-col text-3xl lg:text-4xl lg:mx-auto">
        <h1>Reliable, efficient delivery</h1>
        <h1 className="font-semibold">Powered by Technology</h1>
      </div>

      <p className="text-center text-pgrey max-w-[300px] lg:max-w-[500px] mx-auto leading-relaxed font-semibold lg:font-light">
        Our Artificial Intelligence powered tools use millions of project data
        points to ensure that your project is successful
      </p>
    </div>
  );
}