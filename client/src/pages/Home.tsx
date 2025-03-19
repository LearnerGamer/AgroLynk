import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  imageSrc: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Raj Singh",
    role: "Wheat Farmer, Punjab",
    content: "AgroLynk helped me increase my crop yield by 30% and get better prices for my wheat. The market insights are incredibly valuable!",
    imageSrc: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    id: 2,
    name: "Lakshmi Reddy",
    role: "Coconut Grower, Andhra Pradesh",
    content: "The alternative product suggestions for coconut husks opened up new revenue streams I hadn't considered before.",
    imageSrc: "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    id: 3,
    name: "Vikram Patel",
    role: "Agricultural Supplier",
    content: "As a company, we've been able to better forecast demand and connect directly with farmers who need our products.",
    imageSrc: "https://randomuser.me/api/portraits/men/3.jpg"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="relative bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white dark:bg-gray-900 sm:pb-16 md:pb-20 lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
                  <span className="block">Empowering Farmers</span>
                  <span className="block text-primary">with AI-Powered Insights</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 dark:text-gray-400 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  AgroLynk connects farmers with cutting-edge technology to optimize crop yields, access fair markets, and make data-driven decisions.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Link href="/role-selection">
                      <Button
                        size="lg" 
                        className="w-full flex items-center justify-center px-8 py-3 text-base font-medium rounded-md"
                      >
                        Get Started
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img
            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1932&q=80"
            alt="Farm field at sunset"
          />
        </div>
      </div>

      {/* Testimonials section */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base font-semibold text-primary uppercase tracking-wide">Testimonials</h2>
            <p className="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
              Trusted by farmers across the country
            </p>
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <img
                      className="h-12 w-12 rounded-full"
                      src={testimonial.imageSrc}
                      alt={`${testimonial.name}'s profile`}
                    />
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white">{testimonial.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">
                    "{testimonial.content}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
