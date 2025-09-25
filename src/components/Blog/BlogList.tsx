
import React from 'react';

const blogPosts = [
  { title: "The Secret to Our Perfect Risotto", author: "Chef Marco", date: "2024-08-15", img: "https://images.unsplash.com/photo-1595908129746-57ca5b98559c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60", excerpt: "Discover the techniques and passion that go into creating our signature risotto, a dish that has won the hearts of many." },
  { title: "A Journey Through Wine Country", author: "Sofia Loren", date: "2024-07-22", img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60", excerpt: "Our sommelier shares her recent travels to renowned vineyards and the new additions to our exclusive wine list." },
  { title: "Celebrating a Decade of Culinary Excellence", author: "The Gourmet Haven Team", date: "2024-06-30", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60", excerpt: "Join us as we look back at the last 10 years, celebrating the milestones and the people who have made it all possible." },
  { title: "The Art of Plating", author: "Chef Marco", date: "2024-05-15", img: "https://images.unsplash.com/photo-1504754524776-8f4f37790774?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60", excerpt: "Learn how to present your dishes like a pro. A guide to the art of plating, from our head chef." },
  { title: "Our Farm-to-Table Philosophy", author: "Jane Smith", date: "2024-04-20", img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60", excerpt: "We believe in sourcing the freshest ingredients from local farms. Learn more about our commitment to quality and sustainability." },
  { title: "A Night at Gourmet Haven", author: "A Food Critic", date: "2024-03-10", img: "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60", excerpt: "An unbiased review of our restaurant, from the ambiance to the food and service." },
];

const BlogList = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="relative overflow-hidden">
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-gray-500 text-sm mb-2">{post.date} • by {post.author}</p>
                <h3 className="text-xl font-bold mb-3 hover:text-primary transition-colors"><a href="#">{post.title}</a></h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <a href="#" className="text-primary font-semibold hover:text-green-600">Read More &rarr;</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogList;
