import React from 'react';

const AboutSection = () => {
    return (
        <div>
            <section className="py-16 lg:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative">
                            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
                                alt="Restaurant Interior" className="rounded-xl shadow-xl w-full" />
                                <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-xl shadow-lg">
                                    <span className="block text-3xl font-bold">20+</span>
                                    <span className="block">Years Experience</span>
                                </div>
                        </div>
                        <div className="animate-fade-in">
                            <span className="text-primary font-semibold uppercase tracking-wider">ABOUT US</span>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 mb-6">Crafting Memorable Dining
                                Experiences Since 2003</h2>
                            <p className="text-gray-600 mb-6">At Gourmet Haven, we believe that dining is not just about food, but
                                about creating memorable experiences. Our chefs combine traditional techniques with innovative
                                approaches to bring you dishes that delight all your senses.</p>
                            <p className="text-gray-600 mb-8">We source our ingredients from local farmers and trusted suppliers to
                                ensure the highest quality in every bite. Our commitment to excellence has made us a beloved
                                destination for food enthusiasts.</p>
                            <div className="flex flex-wrap gap-4">
                                <a href="#"
                                    className="bg-primary hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-full transition-colors shadow-md hover:shadow-lg">Read
                                    More</a>
                                <a href="#" className="flex items-center text-dark font-semibold group">
                                    <span
                                        className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-primary mr-3 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <i className="fas fa-play"></i>
                                    </span>
                                    Our Story
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutSection;