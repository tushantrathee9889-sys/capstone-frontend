export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold text-center mb-12">About Voyage</h1>
      
      <div className="prose lg:prose-lg mx-auto text-gray-700">
        <p className="text-xl leading-relaxed">
          Founded in 2023, Voyage is a premium travel company dedicated to creating unforgettable 
          journeys across India. We believe travel is not just about visiting places — it's about 
          creating meaningful experiences and memories.
        </p>

        <div className="grid md:grid-cols-3 gap-8 my-16">
          <div className="text-center">
            <h3 className="text-4xl font-bold text-emerald-600">50+</h3>
            <p className="mt-2">Destinations</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold text-emerald-600">10K+</h3>
            <p className="mt-2">Happy Travelers</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold text-emerald-600">98%</h3>
            <p className="mt-2">Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </div>
  );
}