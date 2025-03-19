import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { apiRequest } from "@/lib/queryClient";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  BarChart, 
  Bar 
} from "recharts";
import { 
  TrendingUp, 
  Users, 
  Truck, 
  Leaf, 
  BarChart3, 
  ArrowUpRight,
  PlusCircle 
} from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import MarketInsightsDisplay from "@/components/farmer/MarketInsightsDisplay";
import { MarketInsight, ChartData } from "@shared/types";
import { formatCurrency, getDemandClass } from "@/lib/utils";

// Byproduct types and mock data
interface Byproduct {
  id: string;
  name: string;
  baseCrop: string;
  description: string;
  uses: string[];
  pricePerKg: number;
  demand: 'Low' | 'Medium' | 'High';
  priceHistory: ChartData[];
  potentialBuyers: {
    name: string;
    distance: number;
    priceOffered: number;
    quantity: number;
  }[];
}

const byproducts: Record<string, Byproduct[]> = {
  "coconut": [
    {
      id: "coconut-husk",
      name: "Coconut Husk",
      baseCrop: "Coconut",
      description: "The fibrous outer shell of the coconut, used in various industries",
      uses: ["Erosion control", "Garden mulch", "Plant pots", "Rope manufacturing"],
      pricePerKg: 12,
      demand: 'High',
      priceHistory: [
        { month: "Jan", price: 10 },
        { month: "Feb", price: 10.5 },
        { month: "Mar", price: 11 },
        { month: "Apr", price: 11.5 },
        { month: "May", price: 12 },
        { month: "Jun", price: 12.5 }
      ],
      potentialBuyers: [
        { name: "EcoSoil Ltd", distance: 25, priceOffered: 13, quantity: 500 },
        { name: "GreenGrow Inc", distance: 45, priceOffered: 12.75, quantity: 1000 },
        { name: "Fiber Industries", distance: 80, priceOffered: 14, quantity: 200 }
      ]
    },
    {
      id: "coconut-shell",
      name: "Coconut Shell",
      baseCrop: "Coconut",
      description: "The hard inner shell, excellent for craft and activated carbon",
      uses: ["Activated carbon", "Handicrafts", "Fuel", "Musical instruments"],
      pricePerKg: 18,
      demand: 'Medium',
      priceHistory: [
        { month: "Jan", price: 16 },
        { month: "Feb", price: 16.5 },
        { month: "Mar", price: 17 },
        { month: "Apr", price: 17.5 },
        { month: "May", price: 18 },
        { month: "Jun", price: 18.2 }
      ],
      potentialBuyers: [
        { name: "CarbonTech", distance: 65, priceOffered: 19, quantity: 300 },
        { name: "ArtisanCrafts", distance: 35, priceOffered: 18.5, quantity: 150 },
        { name: "GreenFuel Co", distance: 55, priceOffered: 17.8, quantity: 500 }
      ]
    }
  ],
  "corn": [
    {
      id: "corn-stover",
      name: "Corn Stover",
      baseCrop: "Corn",
      description: "Corn stalks and leaves left after harvest",
      uses: ["Animal feed", "Biofuel production", "Compost", "Soil enrichment"],
      pricePerKg: 5,
      demand: 'Medium',
      priceHistory: [
        { month: "Jan", price: 4.2 },
        { month: "Feb", price: 4.3 },
        { month: "Mar", price: 4.5 },
        { month: "Apr", price: 4.7 },
        { month: "May", price: 5 },
        { month: "Jun", price: 5.1 }
      ],
      potentialBuyers: [
        { name: "DairyFarms Inc", distance: 30, priceOffered: 5.2, quantity: 1000 },
        { name: "BioEnergy Ltd", distance: 60, priceOffered: 5.5, quantity: 2000 },
        { name: "AgriCompost", distance: 25, priceOffered: 4.9, quantity: 800 }
      ]
    },
    {
      id: "corn-cob",
      name: "Corn Cob",
      baseCrop: "Corn",
      description: "The central core of a corn ear after kernels are removed",
      uses: ["Animal bedding", "Abrasive material", "Furfural production", "BBQ fuel"],
      pricePerKg: 7,
      demand: 'Low',
      priceHistory: [
        { month: "Jan", price: 6.5 },
        { month: "Feb", price: 6.6 },
        { month: "Mar", price: 6.7 },
        { month: "Apr", price: 6.8 },
        { month: "May", price: 7 },
        { month: "Jun", price: 7.1 }
      ],
      potentialBuyers: [
        { name: "PetSupplies Co", distance: 45, priceOffered: 7.3, quantity: 300 },
        { name: "CleanGrill", distance: 35, priceOffered: 7.2, quantity: 250 },
        { name: "ChemTech", distance: 80, priceOffered: 7.5, quantity: 400 }
      ]
    }
  ],
  "wheat": [
    {
      id: "wheat-straw",
      name: "Wheat Straw",
      baseCrop: "Wheat",
      description: "Stems and leaves left after wheat grain harvest",
      uses: ["Animal bedding", "Thatching", "Paper production", "Mulch"],
      pricePerKg: 4,
      demand: 'High',
      priceHistory: [
        { month: "Jan", price: 3.2 },
        { month: "Feb", price: 3.4 },
        { month: "Mar", price: 3.6 },
        { month: "Apr", price: 3.8 },
        { month: "May", price: 4 },
        { month: "Jun", price: 4.2 }
      ],
      potentialBuyers: [
        { name: "LivestockFarms", distance: 20, priceOffered: 4.3, quantity: 2000 },
        { name: "RoofingCo", distance: 50, priceOffered: 4.1, quantity: 1000 },
        { name: "PaperMills Ltd", distance: 70, priceOffered: 4.4, quantity: 1500 }
      ]
    },
    {
      id: "wheat-bran",
      name: "Wheat Bran",
      baseCrop: "Wheat",
      description: "Outer layers of the wheat kernel removed during milling",
      uses: ["Animal feed", "Dietary supplement", "Exfoliant", "Compost"],
      pricePerKg: 15,
      demand: 'Medium',
      priceHistory: [
        { month: "Jan", price: 14 },
        { month: "Feb", price: 14.2 },
        { month: "Mar", price: 14.5 },
        { month: "Apr", price: 14.8 },
        { month: "May", price: 15 },
        { month: "Jun", price: 15.3 }
      ],
      potentialBuyers: [
        { name: "NutriFeeds", distance: 35, priceOffered: 15.5, quantity: 800 },
        { name: "OrganicFoods", distance: 40, priceOffered: 16, quantity: 500 },
        { name: "BeautyProducts", distance: 60, priceOffered: 15.8, quantity: 300 }
      ]
    }
  ]
};

const formSchema = z.object({
  crop: z.string().min(1, { message: "Please select a crop" }),
  location: z.string().min(1, { message: "Please select a location" }),
  quantity: z.coerce.number().min(1, { message: "Quantity must be at least 1 quintal" }),
});

type FormValues = z.infer<typeof formSchema>;

export default function FarmerSell() {
  const [queryParams, setQueryParams] = useState<FormValues | null>(null);
  const [activeTab, setActiveTab] = useState("primary");
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      crop: "",
      location: "",
      quantity: undefined,
    },
  });

  const { data: insights, isLoading } = useQuery<MarketInsight>({
    queryKey: queryParams ? [`/api/farmer/sell?crop=${queryParams.crop}&location=${queryParams.location}&quantity=${queryParams.quantity}`] : [],
    enabled: !!queryParams,
  });

  function onSubmit(values: FormValues) {
    setQueryParams(values);
  }

  // Get byproducts based on the selected crop
  const cropValue = form.watch('crop');
  const availableByproducts = cropValue ? byproducts[cropValue] || [] : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
          Sell Your Agricultural Products
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
          Get market insights for your crops and discover opportunities for crop byproducts
        </p>
      </div>

      <Tabs defaultValue="primary" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="primary" className="text-lg py-3">Primary Crop</TabsTrigger>
          <TabsTrigger value="byproducts" className="text-lg py-3">Byproduct Opportunities</TabsTrigger>
        </TabsList>
        
        <TabsContent value="primary">
          <div className="card-agrarian p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <FormField
                    control={form.control}
                    name="crop"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Crop</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Choose a crop" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="wheat">Wheat</SelectItem>
                            <SelectItem value="corn">Corn</SelectItem>
                            <SelectItem value="coconut">Coconut</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Location</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Choose a location" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="punjab">Punjab</SelectItem>
                            <SelectItem value="andhra">Andhra Pradesh</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Quantity (in quintals)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={1}
                            placeholder="Enter quantity"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Button 
                  type="submit" 
                  variant="agrarian" 
                  size="lg" 
                  className="w-full mt-6"
                >
                  <TrendingUp className="mr-2 h-4 w-4" /> 
                  Get Market Insights
                </Button>
              </form>
            </Form>

            <MarketInsightsDisplay 
              insights={insights || null}
              isLoading={isLoading}
            />
          </div>
        </TabsContent>
        
        <TabsContent value="byproducts">
          <div className="mb-6">
            <Card className="card-agrarian bg-yellow-50/10">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Leaf className="mr-2 h-6 w-6 text-primary" />
                  Crop Byproduct Market Opportunities
                </CardTitle>
                <CardDescription className="text-base">
                  Discover additional revenue streams from your crop byproducts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-card p-6 rounded-lg mb-6">
                  <h3 className="text-lg font-medium mb-4">First select your primary crop to see available byproducts</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="crop"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Select Crop</FormLabel>
                          <Select 
                            onValueChange={(value) => {
                              field.onChange(value);
                              form.setValue('crop', value);
                            }} 
                            value={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Choose a crop" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="wheat">Wheat</SelectItem>
                              <SelectItem value="corn">Corn</SelectItem>
                              <SelectItem value="coconut">Coconut</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {form.watch('crop') && (
                  <div>
                    <h3 className="text-xl font-bold mb-4">Available Byproducts from {form.watch('crop').charAt(0).toUpperCase() + form.watch('crop').slice(1)}</h3>
                    
                    {availableByproducts.length > 0 ? (
                      <div className="grid grid-cols-1 gap-8">
                        {availableByproducts.map((byproduct) => (
                          <Card key={byproduct.id} className="overflow-hidden">
                            <CardHeader className="bg-primary/10 pb-2">
                              <div className="flex justify-between items-start">
                                <div>
                                  <CardTitle>{byproduct.name}</CardTitle>
                                  <CardDescription className="text-sm mt-1">
                                    {byproduct.description}
                                  </CardDescription>
                                </div>
                                <Badge className={`${getDemandClass(byproduct.demand)} ml-2`}>
                                  {byproduct.demand} Demand
                                </Badge>
                              </div>
                            </CardHeader>
                            <CardContent className="pt-4">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                  <h4 className="font-medium text-lg mb-2">Current Market Value</h4>
                                  <div className="bg-card p-4 rounded-lg">
                                    <div className="flex items-center justify-between">
                                      <span className="text-lg">Market Price:</span>
                                      <span className="text-2xl font-bold text-primary">
                                        {formatCurrency(byproduct.pricePerKg)}/kg
                                      </span>
                                    </div>
                                    
                                    <div className="mt-4">
                                      <h5 className="font-medium mb-2">Common Uses:</h5>
                                      <div className="flex flex-wrap gap-2">
                                        {byproduct.uses.map((use, index) => (
                                          <Badge key={index} variant="outline" className="bg-primary/5 text-primary">
                                            {use}
                                          </Badge>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <h4 className="font-medium text-lg mt-6 mb-2">Potential Buyers</h4>
                                  <div className="bg-card rounded-lg overflow-hidden">
                                    <div className="grid grid-cols-1 divide-y divide-border">
                                      {byproduct.potentialBuyers.map((buyer, index) => (
                                        <div key={index} className="p-3 hover:bg-accent/20 transition-colors">
                                          <div className="flex justify-between items-center">
                                            <div>
                                              <div className="font-medium">{buyer.name}</div>
                                              <div className="text-xs text-muted-foreground">
                                                {buyer.distance} km away • Wants {buyer.quantity} kg
                                              </div>
                                            </div>
                                            <div className="text-right">
                                              <div className="font-bold text-primary">
                                                {formatCurrency(buyer.priceOffered)}/kg
                                              </div>
                                              <div className="text-xs text-muted-foreground">
                                                {buyer.priceOffered > byproduct.pricePerKg 
                                                  ? <span className="text-green-500 flex items-center justify-end">
                                                      <ArrowUpRight className="h-3 w-3 mr-1" /> 
                                                      Above market
                                                    </span>
                                                  : "Market price"}
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                                
                                <div>
                                  <h4 className="font-medium text-lg mb-2">Price Trend (Last 6 Months)</h4>
                                  <div className="bg-card p-4 rounded-lg h-64">
                                    <ResponsiveContainer width="100%" height="100%">
                                      <LineChart
                                        data={byproduct.priceHistory}
                                        margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                                      >
                                        <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                                        <XAxis dataKey="month" />
                                        <YAxis />
                                        <Tooltip 
                                          formatter={(value) => [`₹${value}`, 'Price per kg']}
                                          contentStyle={{ 
                                            backgroundColor: 'hsl(var(--card))',
                                            borderColor: 'hsl(var(--border))'
                                          }}
                                        />
                                        <Line 
                                          type="monotone" 
                                          dataKey="price" 
                                          stroke="hsl(var(--primary))" 
                                          strokeWidth={2} 
                                          activeDot={{ r: 8 }} 
                                        />
                                      </LineChart>
                                    </ResponsiveContainer>
                                  </div>
                                  
                                  <div className="mt-4 flex justify-end">
                                    <Button variant="outline" className="mr-2">
                                      Contact Buyers
                                    </Button>
                                    <Button variant="agrarian">
                                      <PlusCircle className="mr-2 h-4 w-4" /> List for Sale
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-card p-6 rounded-lg text-center">
                        <p>No byproducts available for the selected crop.</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
