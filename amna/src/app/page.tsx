const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-6 text-green-700">Welcome to Our Madrasah</h1>
      <p className="mb-4 text-lg text-gray-700">Where knowledge meets spirituality.</p>
      <img
        src="/madrasah.jpg"
        alt="Madrasah Front View"
        className="mx-auto w-1/2 rounded shadow-lg"
      />
    </div>
  );
};

export default Home;
