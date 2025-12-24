function CommunityHighlights() {
  return (
    <section className="w-full bg-white rounded-2xl p-6 md:p-10 border border-[#f2f2f2]">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-primary text-[22px] font-bold leading-tight tracking-[-0.015em]">
          Community Highlights
        </h2>
        <button className="text-sm font-bold bg-primary text-white px-4 py-2 rounded-lg">
          Join Community
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Member Story 1 */}
        <div className="flex flex-col gap-4 p-4 rounded-xl bg-background-light">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full bg-cover bg-center"
              data-alt="Portrait of a smiling woman wearing glasses"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBLfbnERWvXqWdyQa7PfOEEa5KpONNc70QAiilSfRCMure81I7Y3tODkY1Q4TD9580hV0GwJj6MW36WPzyAzuD72x3uu0bQjq_Ob8RkXjFMBbqJoKEov597a-wg7x6ClSqdwbWRpaPVv5C_97T36aMnsT6WKwCNk3udrUIZjK1zChAHaB6JIgc-zg5ndvO7e-E2J8k4clKG5ED_TS2GSjOZV3ej6ubtNzhkA3IaVd5SF3qnD8uuIZUyxGlM2nRw1-f9bu0blCX9akEb")',
              }}
            />
            <div>
              <p className="font-bold text-primary">Emma W.</p>
              <p className="text-xs text-[#757575]">Software Engineer</p>
            </div>
          </div>
          <p className="text-sm text-primary/80 italic">
            "The screen reader accessible coding courses changed my career
            trajectory entirely. I felt seen and supported."
          </p>
        </div>
        {/* Member Story 2 */}
        <div className="flex flex-col gap-4 p-4 rounded-xl bg-background-light">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full bg-cover bg-center"
              data-alt="Portrait of a man smiling in a business suit"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAVJw77GfFk63jSWVYg7tEnRl6X-oo_0BZg9K4MByTa61EGRFcUWQ70Hh7M_vv7EvSuivWMuJMSZ9-AAfcVBxCOP-1eD4ZLFkZbRg8vYlkW07drCtJRHMpE8Wj7sCfXpnrZ1vTKSYvEUrOpYItIAYwsmkFWjKGr9g0zVpa7lg0wu08jJS_onfAXcpeypeHRXRNYT1xMBqgqNnvBRUdKEyLpgAMUZEywwU9LZsQ6KfID_YCiNZYFJSmzWNcji2HnfdUMzItbP3zk3itu")',
              }}
            />
            <div>
              <p className="font-bold text-primary">David K.</p>
              <p className="text-xs text-[#757575]">Project Manager</p>
            </div>
          </div>
          <p className="text-sm text-primary/80 italic">
            "Finally, a platform that doesn't treat accessibility as an
            afterthought. The leadership courses are top-notch."
          </p>
        </div>
        {/* Member Story 3 */}
        <div className="flex flex-col gap-4 p-4 rounded-xl bg-background-light">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full bg-cover bg-center"
              data-alt="Portrait of a creative professional woman"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDbu5l41wbOzTylnLoHuRJIC3KLrMYyT7u6Aw0gBmVpQyx3azz4BJriDgmoXde0V-ZLDh02MYyxYgTaw6aiERxBNGnOI5zKKYfcS8InyF-AtpTUq0nzw95kzt7wx-VjOlqYyvlUEyLaOZpxxhdCrqBaNv2j09GWSra3Hi3B8qx5iotzP0ZNaC8CNsbfvm-DzFNJrlTSY6WaL_Gmyb22-Q5WkyXRjZB4Vgl9GB4t1S2sX4Vf4_GJqz_jNRvjJPcjqbyDeUyv8to5zVRQ")',
              }}
            />
            <div>
              <p className="font-bold text-primary">Sarah J.</p>
              <p className="text-xs text-[#757575]">UX Designer</p>
            </div>
          </div>
          <p className="text-sm text-primary/80 italic">
            "Connecting with other designers with disabilities has been
            empowering. The community here is real."
          </p>
        </div>
      </div>
    </section>
  );
}

export default CommunityHighlights;

