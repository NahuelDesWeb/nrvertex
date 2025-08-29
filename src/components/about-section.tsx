import Image from "next/image";

export default function AboutSection() {
    return (
        <section id="about" className="py-16 sm:py-20 lg:py-24">
            <div className="container">
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">Sobre NRVERTEX</h2>
                        <p className="mt-4 text-base sm:text-lg text-muted-foreground">
                            Somos un equipo de apasionados por la tecnología y el diseño, dedicados a ayudar a negocios como el tuyo a brillar en el mundo digital.
                        </p>
                        <p className="mt-4 text-muted-foreground">
                           Nuestra misión es simple: crear soluciones web efectivas que no solo se vean bien, sino que también funcionen. Combinamos nuestra experiencia en desarrollo con WordPress, Wix y estrategias de SEO probadas para entregar resultados medibles. Creemos en las relaciones a largo plazo, por eso ofrecemos un soporte cercano y continuo.
                        </p>
                    </div>
                    <div className="relative h-64 sm:h-80 w-full md:h-96 rounded-lg overflow-hidden order-1 md:order-2">
                        <Image
                            src="https://picsum.photos/800/600"
                            alt="Nuestro equipo trabajando en la oficina de la agencia"
                            data-ai-hint="modern office developers"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
