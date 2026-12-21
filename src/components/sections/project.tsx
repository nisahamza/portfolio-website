import ProjectCard from "../ui/project-card.component";

export default function Project() {
    return(
        <section id="project" className="min-h-screen bg-porto-blue-200 p-8">
                <h1 className="flex items-center justify-center font-bold text-3xl pb-6">
                    My Projects
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-3 md:max-w-6xl gap-5 max-w-sm mx-auto">
                    <ProjectCard
                        image="/images/projects/project-1.png"
                        title="Umrah Management System"
                        description="A web-based information system developed for PT Syifa Amanah Baitullah to support the management of Umrah travel services."
                        tech={["Next.js", "Node.js", "Midtrans", "TailwindCSS"]}
                        documentationUrl="https://drive.google.com/drive/folders/1uGec9JCsweEH13Fs_dKg3nJUAELgBpCj?usp=sharing"
                    />
                    <ProjectCard
                        image="/images/projects/project-3.png"
                        title="SILENT - Sign Language Translator"
                        tech={["React", "Vite", "TailwindCSS"]}
                        description="SILENT is a web application that translates Indonesian Sign Language into text in real time using image and camera input."
                        documentationUrl="https://drive.google.com/file/d/1YEUGvmyHjBOhA69wmUpM0uRerWaMud6k/view?usp=sharing"
                        demoUrl="https://silent-sign.vercel.app/"
                    />
                    <ProjectCard
                        image="/images/projects/project-2.png"
                        title="Job Fair Information System"
                        tech={["Laravel", "Bootstrap"]}
                        description="A web-based job fair platform developed for Poliwangi's Job Placement Center to facilitate job opportunities and recruitment activities."
                        documentationUrl="https://drive.google.com/file/d/1OqaGdWGxdGO0IOOEAcBMYSHb7Yg5bjUh/view?usp=sharing"
                    />
                </div>
        </section>
    )
}