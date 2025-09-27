import { MainNavigation } from "@/components/navigation/MainNavigation"
import { Footer } from "@/components/navigation/Footer"
import { ScrollToTop } from "@/components/layout/ScrollToTop"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Award, Users, Building, Target, Heart, Star, TrendingUp, Shield } from "lucide-react"

export default function AboutPage() {
  const achievements = [
    {
      icon: Building,
      title: "25+ Years",
      description: "of Excellence in Real Estate"
    },
    {
      icon: Users,
      title: "10,000+",
      description: "Happy Families"
    },
    {
      icon: Award,
      title: "50+",
      description: "Awards & Recognition"
    },
    {
      icon: TrendingUp,
      title: "100+",
      description: "Successful Projects"
    }
  ]

  const values = [
    {
      icon: Heart,
      title: "Customer First",
      description: "We prioritize our customers' needs and satisfaction above everything else, ensuring they get the best value for their investment."
    },
    {
      icon: Shield,
      title: "Trust & Transparency",
      description: "We maintain complete transparency in all our dealings and build lasting relationships based on trust and integrity."
    },
    {
      icon: Star,
      title: "Quality Excellence",
      description: "We are committed to delivering superior quality in every project, using the finest materials and latest construction techniques."
    },
    {
      icon: Target,
      title: "Innovation",
      description: "We continuously innovate and adopt new technologies to provide modern, sustainable, and future-ready living spaces."
    }
  ]

  return (
    <div className="min-h-screen">
      <MainNavigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Chouhan Group</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Building dreams and creating communities for over 25 years with excellence, integrity, and innovation.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 1998, Chouhan Group has been at the forefront of real estate development in Chhattisgarh, 
                  transforming the landscape of modern living with innovative projects and exceptional quality.
                </p>
                <p>
                  What started as a small construction company has grown into one of the most trusted names in real estate, 
                  with a portfolio spanning residential, commercial, and mixed-use developments across the state.
                </p>
                <p>
                  Our commitment to excellence, customer satisfaction, and sustainable development has earned us the trust 
                  of thousands of families who have made our projects their home.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 h-96 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
              <div className="text-center">
                <Building className="h-16 w-16 text-primary mx-auto mb-4" />
                <p className="text-gray-500 font-medium">Company Timeline Coming Soon</p>
                <p className="text-sm text-gray-400 mt-2">25+ years of excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-lg text-gray-600">Milestones that define our journey</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <Card key={index} className="text-center">
                  <CardContent className="pt-6">
                    <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                    <p className="text-gray-600">{achievement.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600">The principles that guide everything we do</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Icon className="h-6 w-6 mr-3 text-primary" />
                      {value.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-lg text-gray-600">Meet the visionaries behind our success</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Mr. Rajesh Chouhan</h3>
                <p className="text-primary font-medium mb-2">Founder & Chairman</p>
                <p className="text-sm text-gray-600">
                  With over 30 years of experience in real estate, Mr. Rajesh Chouhan has been the driving force 
                  behind Chouhan Group&apos;s success and growth.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Mrs. Priya Chouhan</h3>
                <p className="text-primary font-medium mb-2">Managing Director</p>
                <p className="text-sm text-gray-600">
                  Mrs. Priya Chouhan brings strategic vision and operational excellence to ensure 
                  the highest standards in all our projects.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Mr. Vikram Chouhan</h3>
                <p className="text-primary font-medium mb-2">Director - Operations</p>
                <p className="text-sm text-gray-600">
                  Mr. Vikram Chouhan oversees project execution and ensures timely delivery 
                  with uncompromising quality standards.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Awards & Recognition</h2>
            <p className="text-lg text-gray-600">Recognition for our commitment to excellence</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Best Developer 2023</h3>
                <p className="text-sm text-gray-600">Real Estate Excellence Awards</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <Star className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Customer Choice Award</h3>
                <p className="text-sm text-gray-600">Chhattisgarh Real Estate Forum</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <Building className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Innovation in Design</h3>
                <p className="text-sm text-gray-600">Architecture Excellence Awards</p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Trusted Brand</h3>
                <p className="text-sm text-gray-600">Real Estate Trust Index</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Future Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Future Vision</h2>
            <p className="text-lg text-gray-600">Building tomorrow&apos;s communities today</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 h-96 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
              <div className="text-center">
                <Target className="h-16 w-16 text-primary mx-auto mb-4" />
                <p className="text-gray-500 font-medium">Future Projects Coming Soon</p>
                <p className="text-sm text-gray-400 mt-2">Innovation roadmap</p>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Looking Ahead</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  As we look to the future, Chouhan Group is committed to pioneering sustainable development 
                  and smart city solutions that enhance the quality of life for our residents.
                </p>
                <p>
                  Our upcoming projects will feature cutting-edge technology, eco-friendly designs, 
                  and community-centric planning that sets new standards in real estate development.
                </p>
                <p>
                  We envision creating not just buildings, but thriving communities where families 
                  can grow, businesses can flourish, and dreams can come true.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Join Our Journey</h2>
          <p className="text-lg text-gray-600 mb-8">
            Be part of our story and experience the Chouhan Group difference. 
            Let us help you find your perfect home.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <Building className="h-5 w-5 mr-2" />
              Explore Our Projects
            </Button>
            <Button size="lg" variant="outline">
              <Users className="h-5 w-5 mr-2" />
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  )
}
