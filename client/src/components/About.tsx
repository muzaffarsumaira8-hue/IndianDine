export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-foreground" data-testid="text-about-title">
            Lajawab Történetünk
          </h2>
          <div className="space-y-6 text-base md:text-lg leading-relaxed">
            <p className="text-foreground">
              A Lajawab étteremben autentikus indiai konyhát kínálunk Gyulán. 
              Receptjeink generációkon keresztül öröklődtek, megőrizve a hagyományos 
              főzési módszereket, amelyek minden ételt egyedivé tesznek.
            </p>
            <p className="text-muted-foreground">
              Mesterszakácsunk gondosan válogatja a legfinomabb fűszereket és 
              legfrissebb alapanyagokat, hogy autentikus és emlékezetes ételeket 
              készítsen. A tandoor kemencében sült kenyereinktől kezdve a lassan 
              főzött curryinkig minden étel odafigyeléssel és szeretettel készül.
            </p>
            <p className="text-muted-foreground">
              Hiszünk abban, hogy az étel több mint táplálék – a kultúra, 
              a család és az összetartozás ünnepe. Amikor nálunk étkezik, 
              nem csak egy étkezést élvez, hanem megtapasztalja az indiai 
              vendégszeretet melegségét is.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
