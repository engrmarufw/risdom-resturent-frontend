
import React from 'react';

const Team = () => {
  const teamMembers = [
    { name: "John Doe", role: "Head Chef", img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60" },
    { name: "Jane Smith", role: "Sommelier", img: "https://images.unsplash.com/photo-1614283233556-f35b7c80a3d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60" },
    { name: "Peter Jones", role: "Restaurant Manager", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60" },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-4">Meet Our Team</h2>
          <p className="text-gray-600">
            Our team of dedicated professionals is the heart and soul of our restaurant. Get to know the faces behind your favorite dishes.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, i) => (
            <div key={i} className="text-center">
              <img src={member.img} alt={member.name} className="w-40 h-40 rounded-full mx-auto mb-4 object-cover shadow-lg" />
              <h4 className="text-xl font-bold">{member.name}</h4>
              <p className="text-primary">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
