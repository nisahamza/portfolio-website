import JurneyCard from "../ui/journey-card.component";

export default function LearningJourney() {
    return(
        <section id="learning-journey" className="min-h-screen bg-porto-secondary p-5">
                <h1 className="text-center font-bold text-3xl p-8">
                    Learning Journey
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-3 md:max-w-6xl gap-5 max-w-sm mx-auto">
                    <JurneyCard
                        title="Junior Mobile Programmer"
                        description="Certification"
                        year="2026"
                        link="https://drive.google.com/file/d/1F4zsgNQVr9tg9k1dQ6FleDCJzofvrl-n/view?usp=sharing"
                        image="/images/company/BNSP.png"
                    />
                    <JurneyCard
                        title="Listening and Reading"
                        description="TOEIC"
                        year="2026"
                        link="https://drive.google.com/file/d/10bTS-ApfWqAa5C2urwibYAdsdw5k4vUz/view?usp=sharing"
                        image="/images/company/TOEIC.png"
                    />
                    <JurneyCard
                        title="Taksu Tech"
                        description="Internship"
                        year="2025"
                        link="https://drive.google.com/file/d/1OWUyFypg6Z6NjkdnyHjLEF3EUEvFfsyV/view?usp=sharing"
                        image="/images/company/taksu-tech.png"
                    />
                    <JurneyCard
                        title="Front-End dan Back-End Developer"
                        description="Coding Camp"
                        year="2025"
                        link="https://drive.google.com/file/d/1s5ipjfjiafaKwHNvrNN-BmM6P7DZ1IwB/view?usp=sharing"
                        image="/images/company/dicoding-dbs foundation.jpg"
                    />
                </div>
        </section>
    )
}