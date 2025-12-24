function HeroSection() {
  return (
    <section className="w-full">
      <div
        className="flex flex-col gap-6 items-center justify-center rounded-2xl overflow-hidden relative min-h-[500px] p-8 text-center"
        data-alt="Abstract gradient background with warm and inviting colors symbolizing learning and growth"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCR_XuwiETpYc-CmHFCv30_ZGwzPpMu6AiU1gBERGbb_LF3WQ0PP6zTnaj_A0dUBytbGDAaYuRd2SLpMpKcMnXp_shP8_uQ-d3tZkaseUCt7cVYufGVeb3-Wz1k5LI_o6gczu2hC6hmULOTHsgYbEA04UPaSzslFDSilf2ZkHnlgxIzm03ht0oA3m3ONVSnRjps4AaBZRKcxJDOccSNKXdxWLjYC6FOYt8oRGfEFvRj3SNweQEiTd5T1ar97zHZ7szIEmxZO8bMpdCD")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 flex flex-col gap-4 max-w-[800px] items-center">
          <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-[-0.033em]">
            Empowering Every Learner
          </h1>
          <h2 className="text-gray-200 text-base md:text-xl font-normal leading-relaxed max-w-2xl">
            Professional, enterprise-level accessible courses and social
            networking for people with disabilities. Breaking barriers,
            one course at a time.
          </h2>
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <button className="flex h-12 px-6 items-center justify-center rounded-lg bg-white text-primary text-base font-bold shadow-lg hover:bg-gray-100 transition-colors">
              Get Started
            </button>
            <button className="flex h-12 px-6 items-center justify-center rounded-lg bg-primary/80 backdrop-blur-md text-white border border-white/20 text-base font-bold hover:bg-primary transition-colors">
              Browse Courses
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

