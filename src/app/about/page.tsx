import CreationProcess, { CreationStep } from "@/components/studio/CreationProcess";
import { AiOutlineEye, AiOutlineGlobal, AiOutlineTrophy } from "react-icons/ai";
import { FaMusic, FaBrain, FaRegStar, FaUsers, FaCompactDisc } from "react-icons/fa";

export default function AboutPage() {
  const creationSteps: CreationStep[] = [
    {
      id: '1',
      title: 'Concept & Composition',
      description: 'Every track starts with a creative vision - whether it\'s an emotion, story, or sonic landscape we want to explore.',
      icon: FaBrain,
      status: 'completed'
    },
    {
      id: '2',
      title: 'Artistic Development',
      description: 'Our artists develop each composition with their unique style, carefully crafting melodies, harmonies, and rhythms.',
      icon: FaMusic,
      status: 'completed'
    },
    {
      id: '3',
      title: 'Production & Mastering',
      description: 'Professional-grade audio processing, mixing, and mastering to ensure broadcast-quality sound.',
      icon: FaRegStar,
      status: 'completed'
    },
    {
      id: '4',
      title: 'Visual Identity',
      description: 'Custom artwork and visual design that captures the essence and mood of each release.',
      icon: AiOutlineEye,
      status: 'completed'
    }
  ];

  const stats = [
    { label: 'Artists', value: '6+', icon: FaUsers },
    { label: 'Releases', value: '50+', icon: FaCompactDisc },
    { label: 'Genres', value: '15+', icon: FaMusic },
    { label: 'Global Reach', value: 'Worldwide', icon: AiOutlineGlobal },
  ];

  const values = [
    {
      icon: FaBrain,
      title: 'Creative Innovation',
      description: 'We constantly experiment with new sounds, techniques, and ideas to keep our music fresh and exciting.'
    },
    {
      icon: FaUsers,
      title: 'Artist Freedom',
      description: 'Every artist in our collective has the creative autonomy to explore their unique vision and style.'
    },
    {
      icon: AiOutlineTrophy,
      title: 'Quality First',
      description: 'Professional production standards and meticulous attention to detail in every release.'
    },
    {
      icon: AiOutlineGlobal,
      title: 'Global Vision',
      description: 'Creating music that transcends borders and connects with listeners from all walks of life.'
    },
  ];

  return (
    <main className="p-8 space-y-16 max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="flex items-center justify-center gap-4">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h1 className="text-4xl md:text-5xl font-header font-bold text-white">About Echo404 Studios</h1>
          <div className="h-1 w-12 bg-gradient-to-r from-neonPink to-electricCyan rounded-full" />
        </div>
        <p className="text-xl text-warmGray max-w-3xl mx-auto leading-relaxed">
          A cutting-edge music production collective pushing the boundaries of electronic music, 
          from retro-futuristic synthwave to cinematic ambient soundscapes.
        </p>
      </div>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-cardBg rounded-card p-6 border border-mutedPurple text-center hover:border-electricCyan transition-colors">
              <Icon className="text-electricCyan mx-auto mb-3" size={32} />
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-mutedPurple">{stat.label}</div>
            </div>
          );
        })}
      </section>
      
      {/* Our Story */}
      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h2 className="text-3xl font-header font-bold text-white">Our Story</h2>
        </div>
        <div className="space-y-4">
          <p className="text-warmGray text-lg leading-relaxed">
            Echo404 Studios was founded in 2023 with a vision to create boundary-pushing electronic music 
            that resonates with the digital generation. What began as an independent passion project has 
            evolved into a flourishing creative collective of talented artists and producers.
          </p>
          <p className="text-warmGray text-lg leading-relaxed">
            Our music spans multiple genres - from the nostalgic grooves of synthwave to the atmospheric 
            textures of ambient, from driving techno beats to cinematic orchestral arrangements. What unites 
            all our releases is a commitment to innovation, quality, and authentic emotional expression.
          </p>
          <p className="text-warmGray text-lg leading-relaxed">
            We believe music is a universal language that can transport, inspire, and connect. Our mission 
            is to craft sonic experiences that not only entertain but create lasting emotional memories for 
            our listeners around the world.
          </p>
        </div>
      </section>

      {/* Our Values */}
      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h2 className="text-3xl font-header font-bold text-white">Our Values</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div key={value.title} className="bg-cardBg rounded-card p-6 border border-mutedPurple hover:border-electricCyan/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-electricCyan/10">
                    <Icon className="text-electricCyan" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                    <p className="text-warmGray leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Creation Process */}
      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h2 className="text-3xl font-header font-bold text-white">Our Creation Process</h2>
        </div>
        <CreationProcess steps={creationSteps} showTitle={false} />
      </section>

      {/* Artists Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-1 w-12 bg-gradient-to-r from-electricCyan to-neonPink rounded-full" />
          <h2 className="text-3xl font-header font-bold text-white">Our Collective</h2>
        </div>
        <div className="space-y-4">
          <p className="text-warmGray text-lg leading-relaxed">
            Echo404 Studios is home to a diverse roster of talented artists and producers, each bringing 
            their unique perspective and sonic fingerprint to our collective. From electronic pioneers to 
            ambient dreamers, our artists represent the cutting edge of modern music creation.
          </p>
          <p className="text-warmGray text-lg leading-relaxed">
            Each artist maintains full creative autonomy while benefiting from our professional production 
            resources, global distribution network, and collaborative community. We believe in supporting 
            artistic growth and allowing our creators to fully realize their creative visions.
          </p>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-gradient-to-br from-electricCyan/10 to-neonPink/10 rounded-card p-8 border border-electricCyan/30 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Ready to Collaborate?</h2>
        <p className="text-warmGray text-lg mb-6 max-w-2xl mx-auto">
          Whether you&apos;re an artist looking to join our collective or a listener wanting to connect, 
          we&apos;d love to hear from you.
        </p>
        <div className="flex items-center justify-center gap-6">
          <div className="flex items-center gap-2 text-electricCyan">
            <AiOutlineGlobal size={24} />
            <span className="text-lg">worldwide distribution</span>
          </div>
          <div className="flex items-center gap-2 text-electricCyan">
            <FaUsers size={24} />
            <span className="text-lg">creative community</span>
          </div>
          <div className="flex items-center gap-2 text-electricCyan">
            <AiOutlineTrophy size={24} />
            <span className="text-lg">professional quality</span>
          </div>
        </div>
      </section>
    </main>
  );
} 