import { Users, Target, Award, Heart } from "lucide-react"

const About = () => {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-6 text-center">About LocaLink</h1>
        <p className="text-xl text-muted-foreground text-center mb-12">
          Connecting music lovers with unforgettable live experiences
        </p>

        <div className="mb-16">
          <img
            src="/concert-festival-stage-lights.jpg"
            alt="About LocaLink"
            className="w-full h-96 object-cover rounded-lg"
          />
        </div>

        <div className="prose prose-invert max-w-none mb-16">
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-lg text-muted-foreground mb-4">
            Founded in 2024, LocaLink emerged from a simple yet powerful idea: to make discovering and attending live
            concerts as seamless and exciting as the performances themselves. We believe that live music has the power
            to bring people together, create lasting memories, and inspire communities.
          </p>
          <p className="text-lg text-muted-foreground mb-4">
            What started as a small team of music enthusiasts has grown into a comprehensive platform serving thousands
            of event organizers and hundreds of thousands of music fans worldwide. Our mission is to bridge the gap
            between artists and audiences, making every concert experience extraordinary.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-card rounded-lg p-8">
            <Users className="text-primary mb-4" size={40} />
            <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
            <p className="text-muted-foreground">
              To empower artists and organizers with cutting-edge tools while providing fans with seamless access to the
              best live music experiences.
            </p>
          </div>
          <div className="bg-card rounded-lg p-8">
            <Target className="text-primary mb-4" size={40} />
            <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
            <p className="text-muted-foreground">
              To become the world's most trusted platform for live music, creating a vibrant ecosystem where artists
              thrive and fans discover their next favorite experience.
            </p>
          </div>
        </div>

        <div className="bg-card rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Award className="text-primary mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Excellence</h3>
              <p className="text-muted-foreground">
                We strive for excellence in every aspect of our platform and service.
              </p>
            </div>
            <div className="text-center">
              <Heart className="text-primary mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Passion</h3>
              <p className="text-muted-foreground">Our love for music drives everything we do.</p>
            </div>
            <div className="text-center">
              <Users className="text-primary mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Community</h3>
              <p className="text-muted-foreground">We build connections and foster meaningful relationships.</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Join Us on This Journey</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Whether you're an artist, organizer, or music lover, LocaLink is your home for live music experiences.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
