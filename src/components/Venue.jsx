import Reveal from "./Reveal"

export default function Venue() {
  return (
    <section id="venue" className="py-20 text-center">

      <Reveal>

        <h2 className="text-4xl font-[Great_Vibes] text-rose-500 mb-6">
          Venue
        </h2>

        <p className="mb-4">
          Jai Mata Di Vivah Bhawan
        </p>

        <p className="mb-6">
          Contact: +91 7029744327
        </p>

        <div className="max-w-3xl mx-auto">

          <iframe
            src="https://maps.google.com/maps?q=Durga%20Mandir%20Bus%20Stand%20Bariarpur&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="320"
            style={{ border: 0 }}
            loading="lazy"
            className="rounded-lg shadow-md"
          />

          <p style={{ marginTop: "10px" }}>
            📍 Durga Mandir Bus Stand, Bariarpur
            <br />

            <a
              href="https://maps.app.goo.gl/gBSTak2969ACZi1t8?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="text-rose-500 underline"
            >
              Open in Google Maps
            </a>

          </p>

        </div>

      </Reveal>

    </section>
  )
}