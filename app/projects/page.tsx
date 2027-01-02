import { NavbarDemo } from "@/components/navbar-menu";
import Footer from "@/components/footer";
import ProjectCard from "@/components/projects/ProjectCard";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen  bg-white dark:bg-black bg-gray-100">
      <NavbarDemo/>
      <div className="container bg-white dark:bg-black mx-auto px-4 py-8">
        <div className='flex flex-col items-center md:items-start projet'>
          <h1 className=' dark:text-white h-fit w-fit bg-gradient-to-br from-neutral-900 via-neutral-900/90 to-neutral-900/70 bg-clip-text text-4xl font-semibold leading-tight text-transparent dark:from-neutral-300 dark:via-neutral-300/90 dark:to-neutral-300/70'>
            Projets
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <ProjectCard
            title="EzTech"
            caseStudy="eztech"
            image="/vignettes/eztech.webp"
            imageAlt="Page d'accueil d'EzTech"
            tags={["Nuxt", "Express", "Prisma", "PostgreSQL", "MongoDB", "Socket.IO", "Stripe", "Docker"]}
            source="https://github.com/mohed-abbas/eztech"
            website="https://eztech.thecodeman.cloud"
            contribution="prototype de la carte et du suivi de livraison, page de paiement, module entrepôt (stock, préparation des commandes, retours), télémétrie et tests."
          >
            🚚 <span className="font-semibold text-indigo-500 dark:text-indigo-400">Location de matériel tech</span> livré en quelques minutes à Paris : catalogue, paiement en ligne et suivi du livreur en direct sur une carte.
            <br /><br />
            🏭 Projet final en équipe à l&apos;ESGI, avec quatre espaces : client, livreur, gestionnaire d&apos;entrepôt et administrateur.
          </ProjectCard>

          <ProjectCard
            title="Vexilon Esport"
            caseStudy="vexilon-esport"
            image="/vignettes/vexilon-esport.webp"
            imageAlt="Page d'accueil du site Vexilon Esport"
            tags={["Next.js", "React", "GSAP", "Tailwind CSS", "Lucide React"]}
            source="https://github.com/wozevalo/vexilon"
            website="https://vexilon-esport.fr/"
          >
            🎮 <span className="font-semibold text-indigo-600 dark:text-indigo-400">Vexilon Esport</span> est un site vitrine développé pour une <span className="font-semibold text-purple-500 dark:text-purple-400">association esport</span> afin de présenter ses équipes, ses joueurs et son univers.
            <br /><br />
            ⚡ Réalisé avec <span className="font-medium text-blue-500 dark:text-blue-400">Next.js</span> et <span className="font-medium text-cyan-500 dark:text-cyan-400">React</span> pour de bonnes performances, avec <span className="font-medium text-teal-500 dark:text-teal-400">Tailwind CSS</span> pour un design <span className="font-semibold italic">responsive</span>.
            <br /><br />
            ✨ Des animations <span className="font-medium text-green-500 dark:text-green-400">GSAP</span> améliorent l&apos;expérience utilisateur et <span className="font-medium text-purple-500 dark:text-purple-400">Lucide React</span> est utilisé pour les icônes.
          </ProjectCard>

          <ProjectCard
            title="Palestre"
            caseStudy="palestre"
            image="/vignettes/palestre.webp"
            imageAlt="Illustration antique du projet Palestre"
            tags={["Rust", "Cargo", "TCP", "JSON"]}
            source="https://github.com/mohed-abbas/protjet-rust"
            contribution="chargement des fichiers de bytecode, protocole d'échange (trames et messages JSON typés) et serveur d'exécution distant."
          >
            🦀 <span className="font-semibold text-orange-500 dark:text-orange-400">Machine virtuelle à pile</span> déterministe écrite en Rust, avec un exécuteur distant et une arène où s&apos;affrontent des agents en bytecode.
            <br /><br />
            ⚙️ Projet d&apos;équipe à l&apos;ESGI découpé en plusieurs crates : chargement du bytecode, moteur d&apos;exécution, serveur et arène.
          </ProjectCard>

          <ProjectCard
            title="Leboncoin en terminal"
            caseStudy="leboncoin-terminal"
            image="/projet-go.svg"
            imageAlt="Illustration du projet Leboncoin en terminal"
            tags={["Go", "SQL", "Docker", "SSH"]}
            source="https://github.com/WoZe-Dev/Projet-Go"
            contribution="authentification avec confirmation par email, gestion des utilisateurs, recherche de produits et panier."
          >
            🛒 <span className="font-semibold text-orange-500 dark:text-orange-400">Plateforme d&apos;achat en ligne de commande</span> en Go, sur le thème de leboncoin : recherche, panier, paiement simulé et suivi des commandes.
            <br /><br />
            🔐 Projet d&apos;équipe à l&apos;ESGI, avec une application client et une application d&apos;administration, aussi accessibles en SSH.
          </ProjectCard>

          <ProjectCard
            title="WTR-Tourney"
            caseStudy="wtr-tourney"
            image="/vignettes/wtr-tourney.webp"
            imageAlt="Miniature du projet WTR-Tourney"
            tags={["React", "TypeScript", "Express", "Socket.IO", "SSE", "Prisma", "PostgreSQL"]}
            source="https://github.com/WilsonSan5/wtr-tourney"
            contribution="présence des joueurs dans les salons, reprise après une coupure réseau, validation des messages reçus et tests associés."
          >
            🏆 <span className="font-semibold text-purple-500 dark:text-purple-400">Tournois en temps réel</span> à élimination directe : salons de 16 joueurs, duels, arbitrage, chat et notifications en direct.
            <br /><br />
            📡 Projet d&apos;équipe à l&apos;ESGI qui combine WebSocket et SSE.
          </ProjectCard>

          <ProjectCard
            title="Hackathon Michelin"
            caseStudy="hackathon-michelin"
            image="/vignettes/hackathon-michelin.webp"
            imageAlt="Application du hackathon Michelin"
            tags={["Next.js", "React", "Express", "Prisma", "Docker"]}
            source="https://github.com/mohed-abbas/leguidemichelin"
          >
            🏆 Projet conçu lors d&apos;un hackathon autour d&apos;une expérience digitale immersive inspirée de l&apos;univers du <span className="font-semibold text-red-500">Guide Michelin</span>.
            <br /><br />
            🍽️ Cette application invite les utilisateurs à devenir de véritables <span className="font-semibold italic">&laquo; chasseurs d&apos;étoiles &raquo;</span> : explorer des restaurants, partager leurs expériences, valider leurs visites et construire une collection de souvenirs culinaires.
            <br /><br />
            ✨ Pensée pour la <span className="font-semibold">Gen Z</span>, l&apos;interface propose un parcours fluide et engageant, mêlant <span className="font-medium text-yellow-500 dark:text-yellow-400">découverte</span>, <span className="font-medium text-blue-500 dark:text-blue-400">gamification</span> et <span className="font-medium text-purple-500 dark:text-purple-400">storytelling</span> de la marque.
            <br /><br />
            🛠️ Architecture <span className="font-semibold">monorepo</span> avec <span className="font-medium">Next.js</span>, <span className="font-medium">Express</span> et <span className="font-medium">Prisma</span>, déployé avec <span className="font-medium">Docker</span> et optimisé en tant que <span className="font-medium">React</span>.
          </ProjectCard>

          <ProjectCard
            title="Collaboration ( Trello )"
            caseStudy="collaboard"
            image="/vignettes/collaboard.webp"
            imageAlt="Tableau de tâches de l'application Collaboard"
            tags={["Laravel", "SQL", "JavaScript", "HTML/CSS"]}
            source="https://github.com/mohed-abbas/collaboard"
          >
            🎓 <span className="font-semibold text-indigo-500 dark:text-indigo-400">Projet annuel</span> réunissant l&apos;ensemble des compétences acquises autour d&apos;un <span className="font-semibold italic">projet complet et professionnalisant</span>.
            <br /><br />
            🤝 Une application de <span className="font-medium text-blue-500 dark:text-blue-400">collaboration type Trello</span> développée avec <span className="font-medium text-red-500 dark:text-red-400">Laravel</span>, <span className="font-medium text-yellow-500 dark:text-yellow-400">JavaScript</span> et <span className="font-medium text-cyan-500 dark:text-cyan-400">SQL</span>, pour offrir une expérience de <span className="font-semibold text-purple-500 dark:text-purple-400">gestion de projet</span> fluide et intuitive.
          </ProjectCard>

          <ProjectCard
            title="Recherche d'images"
            caseStudy="recherche-images"
            image="/vignettes/recherche-images.webp"
            imageAlt="Outil de recherche d'images"
            tags={["Python", "HTML/CSS", "Javascript"]}
            source="https://github.com/WoZe-Dev/tricycle-research"
            website="/tricycle-office-img"
          >
            🔍 Développement d&apos;un outil d&apos;<span className="font-semibold text-blue-500 dark:text-blue-400">analyse d&apos;image</span> basé sur l&apos;<span className="font-semibold text-purple-500 dark:text-purple-400">intelligence artificielle</span>, permettant d&apos;associer une photo à une <span className="font-semibold text-indigo-500 dark:text-indigo-400">référence produit</span>.
            <br /><br />
            ⚡ Extraction de <span className="font-medium text-cyan-500 dark:text-cyan-400">caractéristiques visuelles</span> et mise en place d&apos;un <span className="font-semibold text-green-500 dark:text-green-400">cache</span> pour accélérer les recherches.
          </ProjectCard>

          <ProjectCard
            title="BetweenUs"
            caseStudy="betweenus"
            image="/vignettes/betweenus.webp"
            imageAlt="Galerie photo BetweenUs"
            tags={["Framework / PHP", "SCSS", "Javascript", "Docker"]}
            source="https://github.com/mohedabbas/betweenus"
            website="/betweenus"
          >
            📸 Projet de groupe à l&apos;<span className="font-semibold text-indigo-500 dark:text-indigo-400">ESGi</span>, une <span className="font-semibold text-blue-500 dark:text-blue-400">application web de galerie photo</span> avec système d&apos;<span className="font-medium text-purple-500 dark:text-purple-400">authentification</span> permettant aux utilisateurs de télécharger et gérer leurs photos.
            <br /><br />
            🛠️ Développée avec un <span className="font-medium text-cyan-500 dark:text-cyan-400">framework PHP</span>, stylisée en <span className="font-medium text-pink-500 dark:text-pink-400">SCSS</span> et animée en <span className="font-medium text-yellow-500 dark:text-yellow-400">JavaScript</span>, le tout conteneurisé avec <span className="font-semibold text-green-500 dark:text-green-400">Docker</span>.
          </ProjectCard>
        </div>
      </div>
      <Footer />
    </div>
  );
}
