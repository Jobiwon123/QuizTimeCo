import { useState } from 'react';

interface AffiliateProduct {
  id: string;
  title: string;
  description: string;
  price: string;
  originalPrice?: string;
  imageUrl: string;
  affiliateUrl: string;
  category: string;
  rating?: number;
  reviewCount?: number;
}

interface AffiliateRecommendationsProps {
  outcome: string;
  quizSlug: string;
  className?: string;
}

export default function AffiliateRecommendations({ outcome, quizSlug, className = '' }: AffiliateRecommendationsProps) {
  const [products, setProducts] = useState<AffiliateProduct[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock data for demonstration - in production, this would come from an API
  const mockProducts: Record<string, AffiliateProduct[]> = {
    cottagecore: [
      {
        id: '1',
        title: 'Vintage Floral Dress',
        description: 'Perfect cottagecore aesthetic with delicate florals',
        price: '$45.99',
        originalPrice: '$65.99',
        imageUrl: '/api/placeholder/300/300',
        affiliateUrl: '#',
        category: 'Fashion',
        rating: 4.8,
        reviewCount: 127
      },
      {
        id: '2',
        title: 'Wicker Picnic Basket',
        description: 'Handwoven basket perfect for countryside adventures',
        price: '$32.50',
        imageUrl: '/api/placeholder/300/300',
        affiliateUrl: '#',
        category: 'Home & Garden',
        rating: 4.6,
        reviewCount: 89
      },
      {
        id: '3',
        title: 'Dried Flower Arrangement Kit',
        description: 'Create your own romantic dried flower displays',
        price: '$28.99',
        imageUrl: '/api/placeholder/300/300',
        affiliateUrl: '#',
        category: 'Crafts',
        rating: 4.9,
        reviewCount: 203
      }
    ],
    clean: [
      {
        id: '4',
        title: 'Minimalist Skincare Set',
        description: 'Clean beauty essentials for that natural glow',
        price: '$89.99',
        originalPrice: '$120.00',
        imageUrl: '/api/placeholder/300/300',
        affiliateUrl: '#',
        category: 'Beauty',
        rating: 4.7,
        reviewCount: 156
      },
      {
        id: '5',
        title: 'Neutral Capsule Wardrobe Guide',
        description: 'Digital guide to building a minimalist wardrobe',
        price: '$19.99',
        imageUrl: '/api/placeholder/300/300',
        affiliateUrl: '#',
        category: 'Fashion',
        rating: 4.8,
        reviewCount: 342
      },
      {
        id: '6',
        title: 'Glass Water Bottle with Bamboo Lid',
        description: 'Sustainable hydration for your wellness journey',
        price: '$24.99',
        imageUrl: '/api/placeholder/300/300',
        affiliateUrl: '#',
        category: 'Wellness',
        rating: 4.5,
        reviewCount: 78
      }
    ],
    dark: [
      {
        id: '7',
        title: 'Vintage Leather Journal',
        description: 'Perfect for your philosophical musings',
        price: '$42.99',
        imageUrl: '/api/placeholder/300/300',
        affiliateUrl: '#',
        category: 'Stationery',
        rating: 4.9,
        reviewCount: 234
      },
      {
        id: '8',
        title: 'Classic Literature Collection',
        description: 'Beautifully bound editions of timeless works',
        price: '$156.99',
        originalPrice: '$200.00',
        imageUrl: '/api/placeholder/300/300',
        affiliateUrl: '#',
        category: 'Books',
        rating: 4.8,
        reviewCount: 67
      },
      {
        id: '9',
        title: 'Antique-Style Desk Lamp',
        description: 'Brass finish lamp for late-night study sessions',
        price: '$78.50',
        imageUrl: '/api/placeholder/300/300',
        affiliateUrl: '#',
        category: 'Home Decor',
        rating: 4.6,
        reviewCount: 145
      }
    ],
    y2k: [
      {
        id: '10',
        title: 'Holographic Phone Case',
        description: 'Iridescent protection with major Y2K vibes',
        price: '$16.99',
        imageUrl: '/api/placeholder/300/300',
        affiliateUrl: '#',
        category: 'Tech',
        rating: 4.4,
        reviewCount: 289
      },
      {
        id: '11',
        title: 'Neon LED Strip Lights',
        description: 'Transform your room into a cyber paradise',
        price: '$29.99',
        originalPrice: '$45.99',
        imageUrl: '/api/placeholder/300/300',
        affiliateUrl: '#',
        category: 'Home Decor',
        rating: 4.7,
        reviewCount: 412
      },
      {
        id: '12',
        title: 'Chunky Platform Sneakers',
        description: 'Bold statement shoes for the main character',
        price: '$89.99',
        imageUrl: '/api/placeholder/300/300',
        affiliateUrl: '#',
        category: 'Fashion',
        rating: 4.5,
        reviewCount: 178
      }
    ]
  };

  // Simulate loading and set products based on outcome
  useState(() => {
    setTimeout(() => {
      setProducts(mockProducts[outcome] || []);
      setLoading(false);
    }, 500);
  });

  const handleProductClick = (product: AffiliateProduct) => {
    // Track affiliate click for analytics
    if (typeof window !== 'undefined') {
      // Send tracking event
      fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'affiliate_click',
          quizSlug,
          outcome,
          productId: product.id,
          productCategory: product.category,
          timestamp: new Date().toISOString()
        })
      }).catch(console.error);
    }
    
    // Open affiliate link
    window.open(product.affiliateUrl, '_blank');
  };

  if (loading) {
    return (
      <div className={`${className}`}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Curated Just for You
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-100 rounded-lg h-64 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <div className={`${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Curated Just for You
      </h3>
      <p className="text-gray-600 mb-6 text-sm">
        Products that match your {outcome} aesthetic ✨
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => handleProductClick(product)}
            className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div className="aspect-square bg-gray-100 relative overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  // Fallback to a placeholder
                  e.currentTarget.src = `data:image/svg+xml;base64,${btoa(`
                    <svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
                      <rect width="100%" height="100%" fill="#f3f4f6"/>
                      <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#9ca3af" font-family="Arial" font-size="14">
                        ${product.category}
                      </text>
                    </svg>
                  `)}`;
                }}
              />
              {product.originalPrice && (
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                  Sale
                </div>
              )}
            </div>
            
            <div className="p-3">
              <h4 className="font-medium text-gray-900 text-sm mb-1 line-clamp-2">
                {product.title}
              </h4>
              <p className="text-gray-600 text-xs mb-2 line-clamp-2">
                {product.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900 text-sm">
                    {product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-gray-500 text-xs line-through">
                      {product.originalPrice}
                    </span>
                  )}
                </div>
                
                {product.rating && (
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400 text-xs">★</span>
                    <span className="text-gray-600 text-xs">
                      {product.rating} ({product.reviewCount})
                    </span>
                  </div>
                )}
              </div>
              
              <div className="mt-2">
                <span className="inline-block bg-purple-100 text-purple-600 text-xs px-2 py-1 rounded-full">
                  {product.category}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          As an affiliate, we may earn a commission from qualifying purchases. This helps us keep Quiz Time Co free! 💜
        </p>
      </div>
    </div>
  );
}