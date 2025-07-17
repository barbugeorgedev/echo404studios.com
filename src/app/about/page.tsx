import CreationProcess, { CreationStep } from "@/components/suno/CreationProcess";
import { AiOutlineCloud, AiOutlineEye, AiOutlineUpload } from "react-icons/ai";
import { FaMusic, FaBrain, FaRegStar } from "react-icons/fa";

export default function AboutPage() {
  const creationSteps: CreationStep[] = [
    {
      id: '1',
      title: 'AI-Powered Composition',
      description: 'Using Suno AI to generate unique musical compositions based on our creative vision.',
      icon: FaBrain,
      status: 'completed'
    },
    {
      id: '2',
      title: 'Artistic Refinement',
      description: 'Our artists refine and enhance the AI-generated music with their unique style and vision.',
      icon: FaMusic,
      status: 'completed'
    },
    {
      id: '3',
      title: 'Quality Enhancement',
      description: 'Advanced audio processing and mastering to ensure professional sound quality.',
      icon: FaRegStar,
      status: 'in-progress'
    },
    {
      id: '4',
      title: 'Visual Design',
      description: 'Creating stunning artwork and visual elements that complement the music.',
      icon: AiOutlineEye,
      status: 'pending'
    },
    {
      id: '5',
      title: 'Distribution',
      description: 'Publishing to YouTube Music and other platforms for global reach.',
      icon: AiOutlineUpload,
      status: 'pending'
    }
  ];

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-header">About Our Studio</h1>
      
      <section className="prose prose-invert max-w-none">
        <h2 className="text-2xl font-header mb-4">Our Story</h2>
        <p className="text-warmGray mb-6 leading-relaxed">
          Our studio&apos;s journey began with a simple vision: to create music that transcends boundaries and connects with listeners on a deep, emotional level. What started as a passion project has grown into a thriving creative hub where innovation meets artistry.
        </p>
        <p className="text-warmGray mb-6">
          From retro-futuristic synthwave to ambient soundscapes, we push the boundaries of what&apos;s possible with AI music generation.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-header mb-4">Our Creation Process</h2>
        <CreationProcess steps={creationSteps} />
      </section>

      <section className="prose prose-invert max-w-none">
        <h2 className="text-2xl font-header mb-4">Our Artists</h2>
        <p className="text-warmGray mb-6">
          We feature 6 distinct artists, each with their own unique musical identity and style. From electronic pioneers to ambient dreamers, our roster represents the cutting edge of AI-assisted music creation.
        </p>
      </section>
    </div>
  );
} 