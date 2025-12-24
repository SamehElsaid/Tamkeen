function AboutUsSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center py-8">
      <div className="flex flex-col gap-5">
        <h2 className="text-primary text-3xl font-bold leading-tight">
          About AccessLearn
        </h2>
        <p className="text-primary/70 text-lg leading-relaxed">
          We believe that education is a fundamental human right. Our
          mission is to dismantle the barriers that prevent people with
          disabilities from accessing professional growth opportunities.
        </p>
        <p className="text-primary/70 text-lg leading-relaxed">
          By combining cutting-edge accessible technology with
          enterprise-grade learning content, we are building a future
          where every learner can thrive.
        </p>
        <button className="w-fit mt-2 px-6 py-3 rounded-lg border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-colors">
          Read Our Manifesto
        </button>
      </div>
      <div
        className="w-full aspect-square md:aspect-4/3 rounded-2xl bg-cover bg-center shadow-lg"
        data-alt="Team working together around a table with laptops and notes"
        style={{
          backgroundImage:
            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBkVhi8yfXfdm7EVBhEDQJJ2b-mYl8tjA6rrdWYyJ9YAsLIw2fln0ZphdkJ_kOQKKqWm8BM2KSO4MrT9Bfeu9gkMWC4D6Tt7KjUvenUbk5CxLwBPMiS4Q13-Hzt-qeJt1YA-DjrirQppN4VwsswHOMfnsSyhkN0zO4Q77MAxQZU2A2S8iSjsYBg_EZcL2iPoaBOqlA6rfA-NOPfr44jQlj0ladCZMaqZkv8-6vYqAy6eXFVOZw9bhOXnWWR10Fzy8jGxesSCEJoab94")',
        }}
      />
    </section>
  );
}

export default AboutUsSection;

