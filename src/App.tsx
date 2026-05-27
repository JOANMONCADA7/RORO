import { useState, useEffect, FormEvent, ChangeEvent } from "react";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Search,
  Scissors,
  Lock,
  Unlock,
  Instagram,
  Facebook,
  Youtube,
  GraduationCap,
  Clock,
  MapPin,
  MessageSquare,
  Sparkles,
  CheckCircle,
  X,
  ChevronRight,
  Database,
  ArrowRight,
  ShieldCheck,
  Check,
  Smartphone
} from "lucide-react";

import pironaPortrait from "./assets/images/pirona_avatar_1779898590417.png";
import pironaLogo from "./assets/images/pirona_gold_logo_1779898611482.png";

// --- TIPOS ---
interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: "Cabello" | "Barba" | "Afeitado" | "Combos";
  status: "available" | "out-of-stock";
  image: string;
}

interface CourseLevel {
  id: string;
  name: string;
  duration: string;
  price: string;
  description: string;
  topics: string[];
}

interface AppSettings {
  whatsappNumber: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDesc: string;
  contactAddress: string;
  contactPhone: string;
  contactHours: string;
  socialYt: string;
  socialIg: string;
  socialTk: string;
  socialFb: string;
}

// --- PRODUCTOS POR DEFECTO ---
const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Cera Moldeadora Premium Matte",
    price: 45000,
    description: "Cera de fijación fuerte y acabado mate natural. Perfecta para texturizar, dar volumen y peinar el cabello diariamente sin dejar residuos blancos ni sensación grasosa.",
    category: "Cabello",
    status: "available",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "prod-2",
    name: "Aceite para Barba Royale",
    price: 50000,
    description: "Mezcla de aceites esenciales hidratantes con fragancia a madera de sándalo. Nutre y suaviza el vello facial áspero, al tiempo que elimina la resequedad de la piel bajo la barba.",
    category: "Barba",
    status: "available",
    image: "https://images.unsplash.com/photo-1626015276681-2b44f25a2e68?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "prod-3",
    name: "Bálsamo Crecimiento Barba (Biotina)",
    price: 60000,
    description: "Bálsamo estimulante enriquecido con Biotina y Minoxidil al 5%. Ayuda a poblar las zonas vacías de la barba fortaleciendo el folículo capilar y acelerando su crecimiento.",
    category: "Barba",
    status: "available",
    image: "https://images.unsplash.com/photo-1605497746444-ac9dbd324d88?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "prod-4",
    name: "Gel para Afeitado de Precisión",
    price: 35000,
    description: "Gel transparente que no hace espuma, ideal para perfilar barba y cuello con total visibilidad. Contiene aloe vera para calmar e hidratar la piel evitando la irritación.",
    category: "Afeitado",
    status: "available",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: "prod-5",
    name: "Combo Barbería en Casa",
    price: 90000,
    description: "Kit completo que incluye nuestra Cera Matte Premium para cabello y el Aceite Royale para barba. El regalo perfecto para el cuidado diario del hombre.",
    category: "Combos",
    status: "available",
    image: "https://images.unsplash.com/photo-1593702295094-aea22597af65?w=500&auto=format&fit=crop&q=60"
  }
];

// --- NIVELES DE CURSO DE BARBERÍA ---
const COURSE_LEVELS: CourseLevel[] = [
  {
    id: "basico",
    name: "Curso Básico de Barbería",
    duration: "4 Semanas (Personalizado)",
    price: "Consultar tarifa por WhatsApp",
    description: "Inicia desde cero en la profesión. Aprende las bases, higiene y las herramientas esenciales.",
    topics: [
      "Teoría fundamental de la barbería",
      "Práctica real con modelos",
      "Aprender técnica con las tijeras",
      "Cómo tener una buena atención al cliente"
    ]
  },
  {
    id: "intermedio",
    name: "Curso de Técnico y Desvanecido",
    duration: "4 Semanas (Personalizado)",
    price: "Consultar tarifa por WhatsApp",
    description: "Perfecciona tus cortes, domina el desvanecido y la atención al cliente de alto nivel.",
    topics: [
      "Técnicas avanzadas de desvanecido",
      "Práctica de corte moderno y tendencias",
      "Aprender técnica con las tijeras avanzada",
      "Cómo tener una buena atención al cliente profesional"
    ]
  },
  {
    id: "avanzado",
    name: "Curso Completo: Experto Master",
    duration: "6 Semanas (Personalizado)",
    price: "Consultar tarifa por WhatsApp",
    description: "Formación integral que cubre todo el arte capilar y el éxito comercial de tu marca.",
    topics: [
      "Teoría de la barbería y su evolución",
      "Práctica intensiva con modelos reales",
      "Aprender técnica con las tijeras al detalle",
      "Desvanecido impecable y corte moderno",
      "Aprender sobre el negocio de la barbería",
      "Cómo tener una buena atención al cliente para ventas efectivas"
    ]
  }
];

// --- AJUSTES POR DEFECTO ---
const DEFAULT_SETTINGS: AppSettings = {
  whatsappNumber: "573106845432",
  heroTitle: "PIRONA.CUT",
  heroSubtitle: "Cuidado, Estilo & Academia Premium",
  heroDesc: "Todo el estilo y profesionalismo de Abraham Pirona en un solo lugar. Adquiere productos de alta gama y domina la profesión con nuestros Cursos Personalizados de Barbería desde lo más básico hasta el nivel avanzado. Todo coordinado de forma directa y ágil por WhatsApp.",
  contactAddress: "Calle 3 con Carrera 30 local 30-16",
  contactPhone: "+57 3106845432",
  contactHours: "Lunes a Sábado: 8:30 AM - 1:00 PM y 2:30 PM - 8:00 PM\n(Atención personalizada)",
  socialYt: "https://youtube.com/@user-mb3wh4ru6y?si=BY7c-_QH7f3rlutU",
  socialIg: "https://www.instagram.com/abraham_pirona?igsh=Zm5kdWNoc3AzZ3d3",
  socialTk: "https://www.tiktok.com/@abrahampirona22?_r=1&_t=ZS-96gYrj9Gnm0",
  socialFb: "https://www.facebook.com/share/19474a9Q9N/"
};

export default function App() {
  // --- ESTADOS ---
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isThemeDark] = useState(true); // Siempre oscuro y dorado premium
  
  // Categoría activa de productos
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Controladores de UI
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Nivel de curso de barbería seleccionado en vista interactiva
  const [selectedCourseLevel, setSelectedCourseLevel] = useState<string>("basico");

  // Estados de Modales del Administrador
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  // Formulario Producto Temporal (Para agregar/editar)
  const [tempProduct, setTempProduct] = useState<Partial<Product>>({
    id: "",
    name: "",
    price: 0,
    description: "",
    category: "Cabello",
    status: "available",
    image: ""
  });
  const [imageTab, setImageTab] = useState<"url" | "file">("file");

  // --- CARGA INICIAL DESDE LOCALSTORAGE ---
  useEffect(() => {
    // Cargar productos
    const localProducts = localStorage.getItem("pirona_products_v2");
    if (localProducts) {
      setProducts(JSON.parse(localProducts));
    } else {
      setProducts(DEFAULT_PRODUCTS);
      localStorage.setItem("pirona_products_v2", JSON.stringify(DEFAULT_PRODUCTS));
    }

    // Cargar configuraciones
    const localSettings = localStorage.getItem("pirona_settings_v2");
    if (localSettings) {
      setSettings(JSON.parse(localSettings));
    } else {
      setSettings(DEFAULT_SETTINGS);
      localStorage.setItem("pirona_settings_v2", JSON.stringify(DEFAULT_SETTINGS));
    }

    // Cargar carrito de sessionStorage si aplica
    const storedCart = sessionStorage.getItem("pirona_cart_v2");
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  // --- GUARDADO DE CARRITO ---
  const saveCart = (newCart: typeof cart) => {
    setCart(newCart);
    sessionStorage.setItem("pirona_cart_v2", JSON.stringify(newCart));
  };

  // --- AGREGAR AL CARRITO ---
  const handleAddToCart = (product: Product) => {
    if (product.status === "out-of-stock") return;
    const existingIndex = cart.findIndex(item => item.product.id === product.id);
    if (existingIndex !== -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      saveCart(updated);
    } else {
      saveCart([...cart, { product, quantity: 1 }]);
    }
  };

  // --- AJUSTAR CANTIDAD ---
  const handleUpdateQuantity = (productId: string, delta: number) => {
    const updated = cart
      .map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty };
        }
        return item;
      })
      .filter(item => item.quantity > 0);
    saveCart(updated);
  };

  // --- ELIMINAR DEL CARRITO ---
  const handleRemoveFromCart = (productId: string) => {
    const updated = cart.filter(item => item.product.id !== productId);
    saveCart(updated);
  };

  // --- COMPRAR POR WHATSAPP (SERIALIZA TODO EL CARRITO) ---
  const handleCheckoutWhatsApp = () => {
    if (cart.length === 0) return;

    let text = `¡Hola *Pirona Cut*! 💈✂️\n\nQuiero realizar un pedido de los siguientes productos premium:\n\n`;
    let subtotal = 0;

    cart.forEach((item, index) => {
      const itemSubtotal = item.product.price * item.quantity;
      subtotal += itemSubtotal;
      text += `*${index + 1}. ${item.product.name}*\n`;
      text += `   Cantidad: ${item.quantity} unidades\n`;
      text += `   Precio unitario: $${new Intl.NumberFormat("es-CO").format(item.product.price)} COP\n`;
      text += `   Subtotal: *$${new Intl.NumberFormat("es-CO").format(itemSubtotal)} COP*\n\n`;
    });

    text += `------------------------------------------\n`;
    text += `🔥 *TOTAL DE COMPRA: $${new Intl.NumberFormat("es-CO").format(subtotal)} COP*\n`;
    text += `------------------------------------------\n\n`;
    text += `📲 *Método de pago/envío:* A coordinar por este medio con Abraham Pirona.\n\n`;
    text += `Quedo atento a su respuesta para coordinar el pago en pesos colombianos. ¡Muchas gracias!`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodedText}`;
    window.open(whatsappUrl, "_blank");
  };

  // --- CONSULTAR POR CURSO VÍA WHATSAPP ---
  const handleCourseInquiry = (levelName: string) => {
    const text = `¡Hola Abraham Pirona! 💈🎓 Estoy interesado en obtener información sobre el *${levelName}* (desde básico hasta avanzado). Quisiera saber tarifas, horarios y metodologías personalizadas de aprendizaje. ¡Muchas gracias!`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodedText}`;
    window.open(whatsappUrl, "_blank");
  };

  // --- SESIÓN ADMINISTRADOR ---
  const handleAdminLogin = (e: FormEvent) => {
    e.preventDefault();
    if (adminPassword === "Pirona20277") {
      setIsAdminLoggedIn(true);
      setIsAdminMode(true);
      setLoginError("");
      setAdminPassword("");
    } else {
      setLoginError("Contraseña incorrecta. Intente de nuevo.");
    }
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setIsAdminMode(false);
  };

  // --- CRUD PRODUCTOS ---
  const handleOpenAddProduct = () => {
    setTempProduct({
      id: "",
      name: "",
      price: 0,
      description: "",
      category: "Cabello",
      status: "available",
      image: ""
    });
    setImageTab("file");
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod: Product) => {
    setTempProduct(prod);
    setImageTab(prod.image.startsWith("data:") ? "file" : "url");
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!tempProduct.name || !tempProduct.price || !tempProduct.image) {
      alert("Por favor complete el nombre, precio e ingrese una imagen.");
      return;
    }

    let updatedProducts = [...products];
    if (tempProduct.id) {
      // Editar
      updatedProducts = updatedProducts.map(p => p.id === tempProduct.id ? (tempProduct as Product) : p);
    } else {
      // Crear nuevo
      const newProduct: Product = {
        ...(tempProduct as Product),
        id: "prod-" + Date.now()
      };
      updatedProducts.unshift(newProduct);
    }

    setProducts(updatedProducts);
    localStorage.setItem("pirona_products_v2", JSON.stringify(updatedProducts));
    setIsProductModalOpen(false);
  };

  const handleDeleteProduct = (productId: string) => {
    if (confirm("¿Está seguro de que desea eliminar este producto del catálogo?")) {
      const updated = products.filter(p => p.id !== productId);
      setProducts(updated);
      localStorage.setItem("pirona_products_v2", JSON.stringify(updated));
    }
  };

  // --- CARGA DE ARCHIVO LOCAL A BASE64 ---
  const handleLocalImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setTempProduct(prev => ({ ...prev, image: uploadEvent.target?.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // --- CONFIGURACIÓN DE PÁGINA ---
  const handleSaveSettings = (e: FormEvent) => {
    e.preventDefault();
    localStorage.setItem("pirona_settings_v2", JSON.stringify(settings));
    setIsSettingsModalOpen(false);
    alert("Configuración de página guardada satisfactoriamente.");
  };

  const handleResetStore = () => {
    if (confirm("🚨 ATENCIÓN: Esto restablecerá todos los productos y configuraciones originales de fábrica. Perderá las modificaciones locales. ¿Desea continuar?")) {
      localStorage.removeItem("pirona_products_v2");
      localStorage.removeItem("pirona_settings_v2");
      setProducts(DEFAULT_PRODUCTS);
      setSettings(DEFAULT_SETTINGS);
      alert("Tienda Pirona Cut restablecida con éxito.");
    }
  };

  // --- BÚSQUEDA Y FILTRADO DE PRODUCTOS ---
  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#0c0c0f] text-gray-100 selection:bg-[#d4af37] selection:text-black">
      
      {/* --- RECTÁNGULOS DE BRILLO DORADO AMBIENT --- */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#d4af37]/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-[#aa841c]/5 blur-[140px] pointer-events-none rounded-full" />

      {/* --- ENCABEZADO / NAVBAR (PREMIUM GLASS) --- */}
      <header className="sticky top-0 z-40 bg-[#0d0d11]/90 backdrop-blur-md border-b border-[#d4af37]/10 shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          
          <a href="#" className="flex items-center gap-2 group">
            <img 
              src={pironaLogo} 
              alt="Pirona Cut Logo" 
              onError={(e) => {
                (e.target as HTMLImageElement).src = "logo.jpg";
              }}
              className="h-11 sm:h-14 w-auto object-contain rounded-md brightness-110 drop-shadow-[0_0_15px_rgba(212,175,55,0.25)] ring-1 ring-[#d4af37]/15"
            />
          </a>

          {/* Enlaces Rápidos */}
          <nav className="hidden md:flex items-center gap-8 font-montserrat text-xs tracking-widest uppercase font-medium">
            <a href="#cursos" className="hover:text-[#d4af37] transition-colors relative group py-1 text-gray-400">
              Cursos Academia
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] transition-all group-hover:w-full" />
            </a>
            <a href="#catalogo" className="hover:text-[#d4af37] transition-colors relative group py-1 text-gray-400">
              Catálogo Tienda
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] transition-all group-hover:w-full" />
            </a>
            <a href="#cobertura" className="hover:text-[#d4af37] transition-colors relative group py-1 text-gray-400">
              Beneficios
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] transition-all group-hover:w-full" />
            </a>
            <a href="#contacto" className="hover:text-[#d4af37] transition-colors relative group py-1 text-gray-400">
              Contacto
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] transition-all group-hover:w-full" />
            </a>
          </nav>

          <div className="flex items-center gap-4">
            
            {/* Indicador Modo Administrador */}
            {isAdminLoggedIn && (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full text-xs text-[#d4af37] font-semibold">
                <ShieldCheck size={14} className="animate-pulse" />
                Dueño Activo
              </span>
            )}

            {/* Carrito de Compras */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#d4af37] hover:bg-[#d4af37]/10 transition-all flex items-center justify-center text-white hover:text-[#d4af37]"
              title="Abrir Carrito"
            >
              <ShoppingBag size={18} />
              {cart.reduce((sum, item) => sum + item.quantity, 0) > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#d4af37] to-[#aa841c] text-black font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-bounce shadow">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* --- HERO / PORTADA PRINCIPAL (PREMIUM LOOK) --- */}
      <section className="relative min-h-[90vh] flex items-center py-16 px-4 overflow-hidden border-b border-[#d4af37]/10 bg-[radial-gradient(circle_at_center,_#141418_0%,_#0c0c0f_100%)]">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left space-y-6">
            <div className="flex justify-center lg:justify-start mb-2">
              <img 
                src={pironaLogo} 
                alt="Pirona Cut Logo" 
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "logo.jpg";
                }}
                className="h-20 sm:h-24 w-auto object-contain filter drop-shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all hover:scale-105 duration-300 pointer-events-none"
              />
            </div>
            
            <span className="text-xs uppercase font-bold tracking-[0.4em] text-[#d4af37] flex items-center justify-center lg:justify-start gap-2">
              <span className="w-8 h-px bg-[#d4af37]" /> {settings.heroSubtitle}
            </span>
            <h1 className="font-cinzel text-5xl sm:text-7xl font-extrabold tracking-wider leading-none text-white">
              <span className="block bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                ESTILO UNICO
              </span>
              <span className="block mt-1 bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa841c] bg-clip-text text-transparent">
                {settings.heroTitle}
              </span>
            </h1>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {settings.heroDesc}
            </p>
            
            {/* CTA's */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a 
                href="#cursos" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa841c] text-black font-extrabold uppercase text-xs tracking-widest rounded-md hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transform hover:-translate-y-0.5 transition-all"
              >
                <GraduationCap size={16} />
                Cursos Barbería
              </a>
              <a 
                href="#catalogo" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 border border-white/15 text-white hover:text-[#d4af37] hover:border-[#d4af37] hover:bg-[#d4af37]/5 font-extrabold uppercase text-xs tracking-widest rounded-md transform hover:-translate-y-0.5 transition-all"
              >
                Ver Catálogo Tienda
                <ArrowRight size={14} />
              </a>
            </div>

            {/* Badges Rápidos */}
            <div className="pt-6 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <p className="font-cinzel text-[#d4af37] text-2xl font-bold">100%</p>
                <p className="text-gray-500 text-[10px] uppercase tracking-wider">Atención directa</p>
              </div>
              <div className="text-center lg:text-left border-l border-white/5 pl-4">
                <p className="font-cinzel text-[#d4af37] text-2xl font-bold">VIP</p>
                <p className="text-gray-500 text-[10px] uppercase tracking-wider">Cursos Personalizados</p>
              </div>
              <div className="text-center lg:text-left border-l border-white/5 pl-4">
                <p className="font-cinzel text-[#d4af37] text-2xl font-bold">COP</p>
                <p className="text-gray-500 text-[10px] uppercase tracking-wider">Pesos Colombianos</p>
              </div>
            </div>

          </div>

          {/* Imagen / Logotipo Principal decorativo */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#aa841c] rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-all duration-700" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border-4 border-[#d4af37] bg-black shadow-[0_0_50px_rgba(212,175,55,0.3)] overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                <img 
                  src={pironaPortrait} 
                  alt="Abraham Pirona" 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "pirona.jpeg";
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- SECCIÓN PRINCIPAL: CURSOS PERSONALIZADOS DE BARBERÍA --- */}
      <section id="cursos" className="py-24 px-4 bg-[#0d0d12] border-b border-[#d4af37]/10 relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase font-bold tracking-[0.3em] text-[#d4af37]">Academia Abraham Pirona</span>
            <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-wider">
              CURSOS PERSONALIZADOS DE BARBERÍA
            </h2>
            <div className="w-20 h-1 bg-[#d4af37] mx-auto opacity-80" />
            <p className="text-gray-400 text-sm">
              ¿Listo para dominar la técnica comercial y el arte capilar? Aprende de la mano del mejor, con clases individuales diseñadas según tu velocidad de aprendizaje. Nos adaptamos a ti desde lo más básico hasta el nivel profesional avanzado.
            </p>
          </div>

          {/* Grid de Modulos e Info */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
            
            {/* Lado izquierdo: Selector Interactivo */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">Selecciona un Nivel Académico:</p>
              
              {COURSE_LEVELS.map(level => {
                const isActive = selectedCourseLevel === level.id;
                return (
                  <button
                    key={level.id}
                    onClick={() => setSelectedCourseLevel(level.id)}
                    className={`text-left p-5 rounded-md border transition-all flex justify-between items-center ${
                      isActive
                        ? "bg-[#d4af37]/10 border-[#d4af37] shadow-[0_4px_15px_rgba(212,175,55,0.15)]"
                        : "bg-[#141418] border-white/5 hover:border-[#d4af37]/40 text-gray-300"
                    }`}
                  >
                    <div>
                      <h4 className={`font-cinzel text-base font-bold ${isActive ? "text-[#d4af37]" : "text-white"}`}>
                        {level.name}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">{level.duration}</p>
                    </div>
                    <ChevronRight size={18} className={isActive ? "text-[#d4af37]" : "text-gray-600"} />
                  </button>
                );
              })}

              {/* Caja de Garantía */}
              <div className="mt-4 p-5 rounded-md bg-[#141418] border border-white/5 flex gap-4 items-center">
                <div className="w-12 h-12 rounded-full bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] shrink-0">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Práctica 100% Real</h4>
                  <p className="text-[11px] text-gray-400 mt-1">Cursos personalizados con modelos reales provistos o sugeridos, garantizando seguridad y soltura antes de graduarte.</p>
                </div>
              </div>
            </div>

            {/* Lado derecho: Detalle del Módulo Seleccionado */}
            <div className="lg:col-span-7 bg-[#141418] border border-[#d4af37]/20 p-8 rounded-md flex flex-col justify-between relative overflow-hidden">
              
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#d4af37]/5 rounded-bl-full pointer-events-none" />

              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#d4af37] bg-[#d4af37]/10 px-3 py-1 rounded">
                    Personalizado Individual
                  </span>
                  <h3 className="font-cinzel text-2xl font-bold text-white mt-4">
                    {COURSE_LEVELS.find(l => l.id === selectedCourseLevel)?.name}
                  </h3>
                  <p className="text-gray-400 text-xs mt-2 italic">
                    {COURSE_LEVELS.find(l => l.id === selectedCourseLevel)?.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs uppercase font-extrabold tracking-widest text-[#d4af37] border-b border-white/5 pb-2">
                    Contenidos de este Curso:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300">
                    {COURSE_LEVELS.find(l => l.id === selectedCourseLevel)?.topics.map((topic, i) => (
                      <li key={i} className="flex gap-2 items-start">
                        <CheckCircle size={14} className="text-[#d4af37] mt-0.5 shrink-0" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded bg-[#0c0c0f] border border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase">Inversión Estimada</p>
                    <p className="font-cinzel text-base font-bold text-white uppercase tracking-wider">
                      {COURSE_LEVELS.find(l => l.id === selectedCourseLevel)?.price}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-500 uppercase">Soporte Continuo</p>
                    <p className="text-xs text-white">Sí, vía WhatsApp Directo</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-gray-400">
                  Todo coordinado directamente vía WhatsApp con el Instructor.
                </span>
                <button
                  onClick={() => handleCourseInquiry(COURSE_LEVELS.find(l => l.id === selectedCourseLevel)?.name || "")}
                  className="w-full sm:w-auto px-6 py-3 bg-[#25d366] text-white font-bold text-xs uppercase tracking-widest rounded-md hover:bg-[#20ba59] transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <MessageSquare size={14} />
                  Consultar Curso por WhatsApp
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* --- BOTÓN DE ADMINISTRADOR & BARRA DE HERRAMIENTAS --- */}
      <section className="py-6 px-4 bg-[#0a0a0d] border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          
          <div className="flex justify-between items-center flex-wrap gap-4">
            <span className="text-xs text-gray-500">
              ¿Eres el dueño del negocio? Ingresa con tu clave privada para editar el menú y textos.
            </span>
            <div className="flex items-center gap-2">
              {!isAdminLoggedIn ? (
                <button
                  onClick={() => {
                    setAdminPassword("");
                    setLoginError("");
                    setIsAdminMode(!isAdminMode);
                  }}
                  className="px-3 py-1.5 bg-white/5 border border-white/10 hover:border-[#d4af37] rounded text-xs text-gray-400 hover:text-white transition-all flex items-center gap-1.5"
                >
                  <Lock size={12} /> Acceso Dueño (Clave)
                </button>
              ) : (
                <button
                  onClick={handleAdminLogout}
                  className="px-3 py-1.5 bg-red-950/20 border border-red-800/40 rounded text-xs text-red-400 hover:text-red-300 transition-all flex items-center gap-1.5"
                >
                  <Unlock size={12} /> Cerrar Sesión Administrador
                </button>
              )}
            </div>
          </div>

          {/* Formulario de Login si se quiere loguear */}
          {isAdminMode && !isAdminLoggedIn && (
            <form onSubmit={handleAdminLogin} className="max-w-md bg-[#141418] border border-[#d4af37]/30 p-5 rounded-md space-y-3 self-end">
              <p className="text-xs font-bold text-[#d4af37] uppercase tracking-wider">Acceso Restringido Pirona Cut</p>
              <div className="flex gap-2">
                <input
                  type="password"
                  placeholder="Ingrese Clave de Dueño (Ej: Pirona20277)"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="flex-1 bg-black/40 border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#d4af37]"
                />
                <button type="submit" className="bg-[#d4af37] text-black font-extrabold text-xs px-4 py-1.5 rounded uppercase hover:bg-white transition-colors">
                  Validar
                </button>
              </div>
              {loginError && <p className="text-[11px] text-red-500 font-medium">{loginError}</p>}
              <p className="text-[9px] text-gray-600">Contraseña por defecto de su manual técnico: Pirona20277</p>
            </form>
          )}

          {/* Barra de Herramientas de Administrador */}
          {isAdminLoggedIn && (
            <div className="bg-[#141418] border-2 border-dashed border-[#d4af37] p-6 rounded-md space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-cinzel text-[#d4af37] text-sm font-bold flex items-center gap-2">
                  <Database size={16} /> HERRAMIENTAS DE CONTROL ACTIVO
                </span>
                <span className="text-[10px] text-gray-400">Los cambios se guardan autogestionados de inmediato.</span>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleOpenAddProduct}
                  className="px-4 py-2 bg-gradient-to-r from-[#d4af37] to-[#aa841c] text-black font-bold text-xs uppercase tracking-wider rounded hover:shadow-lg transition-all flex items-center gap-1.5"
                >
                  <Plus size={14} /> + Agregar Nuevo Producto
                </button>
                <button
                  onClick={() => setIsSettingsModalOpen(true)}
                  className="px-4 py-2 bg-white/5 border border-white/10 hover:border-[#d4af37] rounded text-xs text-white transition-all flex items-center gap-1.5"
                >
                  Editar Datos Generales y Contacto
                </button>
                <button
                  onClick={() => {
                    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ products, settings }));
                    const dlAnchor = document.createElement('a');
                    dlAnchor.setAttribute("href", dataStr);
                    dlAnchor.setAttribute("download", `pironacut_backup_${new Date().toISOString().slice(0, 10)}.json`);
                    dlAnchor.click();
                  }}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded text-xs text-gray-400 hover:text-white transition-all"
                >
                  Descargar Copia de Seguridad (JSON)
                </button>
                <button
                  onClick={handleResetStore}
                  className="px-4 py-2 bg-red-950/20 border border-red-800/40 hover:bg-red-800 hover:text-white text-xs text-red-400 rounded transition-all ml-auto"
                >
                  Restablecer todo por fábrica
                </button>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* --- CATÁLOGO DE PRODUCTOS --- */}
      <section id="catalogo" className="py-24 px-4 bg-gradient-to-b from-[#0c0c0f] to-[#0e0e12] relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase font-bold tracking-[0.3em] text-[#d4af37]">La Tienda de Abraham Pirona</span>
            <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-wider">
              NUESTROS PRODUCTOS PREMIUM
            </h2>
            <div className="w-20 h-1 bg-[#d4af37] mx-auto opacity-80" />
            <p className="text-gray-400 text-sm">
              Ceras moldeadoras de acabado mate, aceites nutritivos para barba de madera de sándalo y bálsamos estimuladores activos. Seleccionados con altísima calidad para mantener la salud capilar.
            </p>
          </div>

          {/* Filtros de Categoría y Buscador */}
          <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-10 bg-[#141418] border border-white/5 p-4 rounded-md">
            
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Buscar cera, de barba, combo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0c0c0f] border border-white/10 rounded px-10 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#d4af37] transition-all"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto w-full md:w-auto tracking-wider font-montserrat text-[10px] uppercase font-bold py-1">
              {["all", "Cabello", "Barba", "Afeitado", "Combos"].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full border transition-all shrink-0 ${
                    activeCategory === cat
                      ? "bg-[#d4af37] border-transparent text-black"
                      : "bg-[#0c0c0f] border-white/5 text-gray-400 hover:border-gray-700 hover:text-white"
                  }`}
                >
                  {cat === "all" ? "Todos" : cat}
                </button>
              ))}
            </div>

          </div>

          {/* Grilla de Catálogo */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => {
              const isOut = product.status === "out-of-stock";
              return (
                <div 
                  key={product.id} 
                  className="bg-[#141418] border border-white/5 rounded-md overflow-hidden relative group hover:border-[#d4af37]/50 shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  
                  {/* Etiqueta de Categoría */}
                  <span className="absolute top-4 left-4 z-10 bg-black/80 border border-[#d4af37]/30 text-[#d4af37] font-semibold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded">
                    {product.category}
                  </span>

                  {/* Agotado badge */}
                  {isOut && (
                    <div className="absolute top-4 right-4 z-10 bg-red-600 text-white font-black text-[9px] uppercase tracking-widest px-2.5 py-1 rounded shadow-lg">
                      Agotado
                    </div>
                  )}

                  {/* Wrapper de Imagen */}
                  <div className="h-64 sm:h-72 w-full bg-black/40 overflow-hidden relative flex items-center justify-center p-6 border-b border-white/5">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://placehold.co/400x400/141418/d4af37?text=Sin+Imagen";
                      }}
                      className="max-h-full max-w-full object-contain transform group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>

                  {/* Detalles del Producto */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-montserrat text-base font-extrabold text-white leading-tight">
                        {product.name}
                      </h4>
                      <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-center bg-[#0c0c0f] p-3 rounded border border-white/5">
                      <div>
                        <span className="text-[9px] text-gray-500 uppercase block">Precio COP</span>
                        <span className="font-cinzel text-base font-bold text-[#d4af37]">
                          ${new Intl.NumberFormat("es-CO").format(product.price)}
                        </span>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={isOut}
                        className={`px-4 py-2 rounded font-extrabold text-[10px] uppercase tracking-wider transition-all shadow ${
                          isOut
                            ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                            : "bg-gradient-to-r from-[#d4af37] to-[#aa841c] text-black hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                        }`}
                      >
                        Añadir
                      </button>
                    </div>

                  </div>

                  {/* Controles rápidos de admin en la base */}
                  {isAdminLoggedIn && (
                    <div className="bg-black/95 border-t border-[#d4af37] p-3 flex justify-around gap-2 z-10">
                      <button
                        onClick={() => handleOpenEditProduct(product)}
                        className="px-3 py-1 bg-[#d4af37]/10 hover:bg-[#d4af37]/30 border border-[#d4af37] text-[#d4af37] font-bold text-[10px] uppercase tracking-wider rounded"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="px-3 py-1 bg-red-950/20 hover:bg-red-800 border border-red-800 text-red-400 hover:text-white font-bold text-[10px] uppercase tracking-wider rounded"
                      >
                        Eliminar
                      </button>
                    </div>
                  )}

                </div>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-[#141418] rounded border border-white/5">
              <p className="text-gray-500 text-sm">No se encontraron productos que coincidan con la búsqueda.</p>
            </div>
          )}

        </div>
      </section>

      {/* --- SECCIÓN COBERTURA Y BENEFICIOS (100% WHATSAPP) --- */}
      <section id="cobertura" className="py-20 px-4 bg-[#0a0a0d] border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-[#141418] border border-[#d4af37]/10 rounded-md">
              <div className="w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center text-[#d4af37] mb-4">
                <Smartphone size={22} className="text-[#25d366]" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Pedidos por WhatsApp</h3>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                Todo el proceso de compra se unifica en nuestra línea de WhatsApp. Haces tu pedido en el carrito web y se genera un mensaje rápido y limpio directo con Abraham Pirona.
              </p>
            </div>
            
            <div className="p-6 bg-[#141418] border border-[#d4af37]/10 rounded-md">
              <div className="w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center text-[#d4af37] mb-4">
                <Check size={22} className="text-[#d4af37]" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Método Conveniente</h3>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                El pago y la entrega en Pesos Colombianos se coordinan de manera ágíl e individualizada mediante chat directo sin trámites engorrosos ni pérdidas de datos.
              </p>
            </div>

            <div className="p-6 bg-[#141418] border border-[#d4af37]/10 rounded-md">
              <div className="w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center text-[#d4af37] mb-4">
                <Scissors size={20} className="text-white" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Sello de Barbería Real</h3>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                No somos una tienda automatizada fría. Cada producto y curso está avalado y asesorado personalmente por Abraham Pirona para ajustar tus necesidades ideales.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* --- PIRONA EN REDES (GALLERY) --- */}
      <section className="py-24 px-4 bg-[#0c0c0f] relative border-b border-[#d4af37]/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase font-bold tracking-[0.3em] text-[#d4af37]">Nuestra Comunidad Virtual</span>
            <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-wider">
              SIGUE A @ABRAHAM_PIRONA
            </h2>
            <div className="w-20 h-1 bg-[#d4af37] mx-auto opacity-80" />
            <p className="text-gray-400 text-sm">
              Conéctate a nuestras cuentas oficiales donde compartimos diariamente cortes, transformaciones extremas, tutoriales educativos y el estilo de vida de la barbería.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Instagram Card */}
            <a 
              href={settings.socialIg} 
              target="_blank" 
              rel="noreferrer" 
              className="bg-[#141418] border border-[#d4af37]/20 p-6 rounded hover:border-[#d4af37] hover:bg-[#d4af37]/5 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white">
                  <Instagram size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-wide text-white group-hover:text-[#d4af37] transition-colors">Instagram Oficial</h4>
                  <p className="text-xs text-gray-400 mt-1">@abraham_pirona</p>
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed">Mira fotos de cortes degradados premium, historias activas del día a día de la barbería y reels con transformaciones increíbles.</p>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-bold mt-6 inline-flex items-center gap-1">
                Ir a Perfil <ChevronRight size={10} />
              </span>
            </a>

            {/* YouTube Card */}
            <a 
              href={settings.socialYt} 
              target="_blank" 
              rel="noreferrer" 
              className="bg-[#141418] border border-[#d4af37]/20 p-6 rounded hover:border-[#d4af37] hover:bg-[#d4af37]/5 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white">
                  <Youtube size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-wide text-white group-hover:text-[#d4af37] transition-colors">YouTube Video Tutoriales</h4>
                  <p className="text-xs text-gray-400 mt-1">Abraham Pirona</p>
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed">Suscríbete para acceder gratis a tutoriales explicados paso a paso de corte de cabello clásico, afeitados con navaja y uso de material.</p>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-bold mt-6 inline-flex items-center gap-1">
                Ir a Canal <ChevronRight size={10} />
              </span>
            </a>

            {/* TikTok Card */}
            <a 
              href={settings.socialTk} 
              target="_blank" 
              rel="noreferrer" 
              className="bg-[#141418] border border-[#d4af37]/20 p-6 rounded hover:border-[#d4af37] hover:bg-[#d4af37]/5 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center text-[#25f4ee]">
                  <span className="font-extrabold text-xs text-white">TikTok</span>
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-wide text-white group-hover:text-[#d4af37] transition-colors">TikTok Clips Rápidos</h4>
                  <p className="text-xs text-gray-400 mt-1">@abrahampirona22</p>
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed">Mira videos cortos dinámicos, técnicas rápidas de sombreado, humor barbero y tendencias mundiales del sector.</p>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-bold mt-6 inline-flex items-center gap-1">
                Sintonizar <ChevronRight size={10} />
              </span>
            </a>

            {/* Facebook Card */}
            <a 
              href={settings.socialFb} 
              target="_blank" 
              rel="noreferrer" 
              className="bg-[#141418] border border-[#d4af37]/20 p-6 rounded hover:border-[#d4af37] hover:bg-[#d4af37]/5 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-[#1877f2] flex items-center justify-center text-white">
                  <Facebook size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-wide text-white group-hover:text-[#d4af37] transition-colors">Facebook Página</h4>
                  <p className="text-xs text-gray-400 mt-1">Pirona Cut</p>
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed">Conéctate a la página para enterarte de ofertas especiales en ceras moldeadoras, anuncios de nuevos cupos académicos y posts de la red.</p>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-bold mt-6 inline-flex items-center gap-1">
                Ver Página <ChevronRight size={10} />
              </span>
            </a>

          </div>

        </div>
      </section>

      {/* --- SECCIÓN CONTACTO DIRECTO (SIN GOOGLE MAPS COMO SOLICITADO) --- */}
      <section id="contacto" className="py-24 px-4 bg-[#0d0d12]">
        <div className="max-w-4xl mx-auto bg-[#141418] border border-[#d4af37]/30 rounded-lg overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.9)] p-8 sm:p-12">
          
          <div className="text-center space-y-4 mb-10">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#d4af37]">Sintoniza Directamente</span>
            <h2 className="font-cinzel text-3xl font-bold text-white tracking-wide">
              RESERVAS & CONTACTO COMERCIAL
            </h2>
            <div className="w-16 h-0.5 bg-[#d4af37] mx-auto" />
            <p className="text-gray-400 text-xs">
              Recuerda que toda reserva de cita, asesoramiento personalizado de productos y postulaciones de alumnos se procesa velozmente a través de WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-t border-white/5 pt-8">
            
            <div className="space-y-6 text-xs text-gray-300">
              <div className="flex gap-4 items-start">
                <MapPin className="text-[#d4af37] mt-1 shrink-0" size={18} />
                <div>
                  <h4 className="font-extrabold uppercase tracking-wide text-white mb-1">Local Físico</h4>
                  <p className="text-gray-400">{settings.contactAddress}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <MessageSquare className="text-[#d4af37] mt-1 shrink-0" size={18} />
                <div>
                  <h4 className="font-extrabold uppercase tracking-wide text-white mb-1">WhatsApp de Contacto Directo</h4>
                  <p className="text-gray-400">{settings.contactPhone}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Clock className="text-[#d4af37] mt-1 shrink-0" size={18} />
                <div>
                  <h4 className="font-extrabold uppercase tracking-wide text-white mb-1">Horario Académico & de Atención</h4>
                  <p className="text-gray-400 whitespace-pre-line">{settings.contactHours}</p>
                </div>
              </div>
            </div>

            <div className="bg-black/50 border border-white/10 p-6 rounded-md space-y-4 text-center">
              <div className="w-12 h-12 bg-[#25d366]/10 text-[#25d366] rounded-full flex items-center justify-center mx-auto mb-2">
                <MessageSquare size={24} />
              </div>
              <h4 className="font-cinzel text-lg font-bold text-white uppercase">¿Conversamos por WhatsApp?</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Haz clic en el botón de abajo para comunicarte con Abraham Pirona de inmediato. Agenda cortes, asesórate de cursos personalizados o resuelve tus dudas comerciales.
              </p>
              <a
                href={`https://wa.me/${settings.whatsappNumber}?text=¡Hola%20Abraham%20Pirona!%20Quisiera%20reservar%20una%20cita%20o%20consultar%20por%20los%20cursos%20de%20barbería.`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#25d366] text-white font-extrabold text-xs uppercase tracking-widest rounded-md hover:bg-[#20ba59] transition-colors shadow"
              >
                Escribir a WhatsApp
              </a>
            </div>

          </div>

          <div className="mt-10 pt-8 border-t border-white/5 flex gap-4 justify-center">
            <a href={settings.socialIg} target="_blank" rel="noreferrer" className="p-3 bg-white/5 hover:bg-[#d4af37]/10 border border-white/10 hover:border-[#d4af37] text-gray-400 hover:text-[#d4af37] transition-all rounded-full">
              <Instagram size={16} />
            </a>
            <a href={settings.socialYt} target="_blank" rel="noreferrer" className="p-3 bg-white/5 hover:bg-[#d4af37]/10 border border-white/10 hover:border-[#d4af37] text-gray-400 hover:text-[#d4af37] transition-all rounded-full">
              <Youtube size={16} />
            </a>
            <a href={settings.socialFb} target="_blank" rel="noreferrer" className="p-3 bg-white/5 hover:bg-[#d4af37]/10 border border-white/10 hover:border-[#d4af37] text-gray-400 hover:text-[#d4af37] transition-all rounded-full">
              <Facebook size={16} />
            </a>
          </div>

        </div>
      </section>

      {/* --- PIE DE PÁGINA / FOOTER --- */}
      <footer className="bg-black py-12 px-4 border-t border-white/5 text-center text-xs text-gray-500 font-montserrat tracking-widest">
        <div className="max-w-7xl mx-auto space-y-4">
          <p className="font-cinzel text-base tracking-widest text-[#d4af37] uppercase">PIRONA.CUT PREMIUM ACADEMY</p>
          <p>&copy; 2026 Pirona Cut &copy; Abraham Pirona. Todos los derechos reservados. Diseñado para caballeros distinguidos.</p>
        </div>
      </footer>


      {/* ==================== CARRITO LATERAL SLIDE-OVER DRAWER ==================== */}
      <div className={`fixed inset-0 z-50 overflow-hidden transition-all ${isCartOpen ? "visible" : "invisible"}`}>
        
        {/* Backdrop overlay */}
        <div 
          onClick={() => setIsCartOpen(false)}
          className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${isCartOpen ? "opacity-100" : "opacity-0"}`} 
        />

        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <div className={`w-screen max-w-md bg-[#0e0e12] border-l border-white/10 flex flex-col justify-between shadow-2xl transition-transform duration-300 transform ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}>
            
            <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center bg-[#141418]">
              <h3 className="font-cinzel text-lg font-bold text-white flex items-center gap-2">
                <ShoppingBag size={18} className="text-[#d4af37]" /> Tu Carrito Premium
              </h3>
              <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-[#d4af37] transition-colors p-1">
                <X size={20} />
              </button>
            </div>

            {/* Lista de Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 space-y-4">
                  <ShoppingBag size={48} className="text-gray-600 mx-auto" />
                  <p className="text-gray-400 text-sm">Tu carrito de compras está vacío.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="px-4 py-2 border border-[#d4af37] text-[#d4af37] font-bold text-xs uppercase tracking-widest rounded hover:bg-[#d4af37]/5 transition-all"
                  >
                    Volver a Tienda
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.product.id} className="bg-[#141418] border border-white/5 p-4 rounded-md flex gap-4 items-center relative">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://placehold.co/100x100/141418/d4af37?text=Error";
                      }} 
                      className="w-16 h-16 rounded object-contain bg-black/30 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-white truncate my-0.5">{item.product.name}</h4>
                      <p className="text-xs text-[#d4af37] font-bold">
                        ${new Intl.NumberFormat("es-CO").format(item.product.price)} COP
                      </p>
                      
                      {/* Controladores de Cantidad */}
                      <div className="flex items-center gap-2 mt-2">
                        <button 
                          onClick={() => handleUpdateQuantity(item.product.id, -1)}
                          className="w-6 h-6 rounded bg-black flex items-center justify-center text-gray-400 hover:text-white border border-white/5"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-xs font-semibold text-white px-2">{item.quantity}</span>
                        <button 
                          onClick={() => handleUpdateQuantity(item.product.id, 1)}
                          className="w-6 h-6 rounded bg-black flex items-center justify-center text-gray-400 hover:text-white border border-white/5"
                        >
                          <Plus size={10} />
                        </button>
                      </div>

                    </div>
                    
                    <button 
                      onClick={() => handleRemoveFromCart(item.product.id)}
                      className="text-gray-500 hover:text-red-500 transition-colors p-2 absolute top-2 right-2"
                      title="Eliminar del carrito"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Pie de Carrito con Total */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#141418] space-y-4">
                
                <div className="space-y-1.5 text-xs text-gray-400">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="text-white font-bold">
                      ${new Intl.NumberFormat("es-CO").format(cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0))} COP
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Envío:</span>
                    <span className="text-[#d4af37] font-bold">A acordar vía WhatsApp</span>
                  </div>
                  <div className="flex justify-between font-extrabold text-[#d4af37] pt-2 border-t border-white/5 text-sm">
                    <span>Total del Pedido:</span>
                    <span>
                      ${new Intl.NumberFormat("es-CO").format(cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0))} COP
                    </span>
                  </div>
                </div>

                <button 
                  onClick={handleCheckoutWhatsApp}
                  className="w-full py-4 bg-[#25d366] text-white font-extrabold text-xs uppercase tracking-widest rounded-md hover:bg-[#20ba59] transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <MessageSquare size={16} />
                  Enviar Pedido por WhatsApp
                </button>
                <p className="text-[10px] text-gray-500 text-center uppercase tracking-wide">
                  Se generará una plantilla automática para acordar pago en COP
                </p>

              </div>
            )}

          </div>
        </div>

      </div>


      {/* ==================== GENERAL SETTINGS MODAL (ADMIN ONLY) ==================== */}
      {isSettingsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#141418] border border-[#d4af37] max-w-2xl w-full rounded-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            <div className="px-6 py-4 bg-black border-b border-white/5 flex justify-between items-center">
              <h3 className="font-cinzel text-[#d4af37] text-lg font-bold">CONFIGURACIÓN GENERAL DE PÁGINA</h3>
              <button onClick={() => setIsSettingsModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveSettings} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Número de WhatsApp de Ventas (sin +)*</label>
                  <input
                    type="text"
                    required
                    value={settings.whatsappNumber}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                    placeholder="Ej: 573106845432"
                  />
                  <small className="text-gray-500">Formule el número con código de país. Ej: 57 para Colombia.</small>
                </div>
                
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Teléfono para Exhibir en Contacto</label>
                  <input
                    type="text"
                    required
                    value={settings.contactPhone}
                    onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                    placeholder="Ej: +57 3106845432"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Título Principal Hero *</label>
                  <input
                    type="text"
                    required
                    value={settings.heroTitle}
                    onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Slogan Subtítulo Hero *</label>
                  <input
                    type="text"
                    required
                    value={settings.heroSubtitle}
                    onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-gray-400">Descripción del Negocio Hero *</label>
                <textarea
                  rows={2}
                  required
                  value={settings.heroDesc}
                  onChange={(e) => setSettings({ ...settings, heroDesc: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-gray-400">Dirección Física del Local *</label>
                <input
                  type="text"
                  required
                  value={settings.contactAddress}
                  onChange={(e) => setSettings({ ...settings, contactAddress: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-gray-400">Horarios de Atención *</label>
                <textarea
                  rows={2}
                  required
                  value={settings.contactHours}
                  onChange={(e) => setSettings({ ...settings, contactHours: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white"
                />
              </div>

              {/* Redes Sociales */}
              <div className="border-t border-white/5 pt-4 space-y-4">
                <p className="text-[10px] uppercase font-bold text-[#d4af37]">Enlaces a Redes Sociales oficiales:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-400">Enlace Instagram</label>
                    <input
                      type="url"
                      value={settings.socialIg}
                      onChange={(e) => setSettings({ ...settings, socialIg: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-400">Enlace TikTok</label>
                    <input
                      type="url"
                      value={settings.socialTk}
                      onChange={(e) => setSettings({ ...settings, socialTk: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-400">Enlace YouTube</label>
                    <input
                      type="url"
                      value={settings.socialYt}
                      onChange={(e) => setSettings({ ...settings, socialYt: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-400">Enlace Facebook</label>
                    <input
                      type="url"
                      value={settings.socialFb}
                      onChange={(e) => setSettings({ ...settings, socialFb: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-black/50 border-t border-white/5 -mx-6 -mb-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsSettingsModalOpen(false)}
                  className="px-4 py-2 border border-white/10 rounded hover:bg-white/5 text-gray-300 font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-[#d4af37] to-[#aa841c] text-black font-extrabold uppercase rounded"
                >
                  Guardar Configuración
                </button>
              </div>

            </form>

          </div>
        </div>
      )}


      {/* ==================== PRODUCT ADD/EDIT MODAL (ADMIN ONLY) ==================== */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#141418] border border-[#d4af37] max-w-xl w-full rounded-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            <div className="px-6 py-4 bg-black border-b border-white/5 flex justify-between items-center">
              <h3 className="font-cinzel text-[#d4af37] text-lg font-bold">
                {tempProduct.id ? "EDITAR PRODUCTO" : "NUEVO PRODUCTO PREMIUM"}
              </h3>
              <button onClick={() => setIsProductModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Nombre del Producto *</label>
                  <input
                    type="text"
                    required
                    value={tempProduct.name || ""}
                    onChange={(e) => setTempProduct({ ...tempProduct, name: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                    placeholder="Ej: Cera Mate Barber"
                  />
                </div>
                
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Precio COP (Pesos Colombianos) *</label>
                  <input
                    type="number"
                    required
                    value={tempProduct.price || ""}
                    onChange={(e) => setTempProduct({ ...tempProduct, price: parseInt(e.target.value) || 0 })}
                    className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                    placeholder="Ej: 45000"
                  />
                  <small className="text-gray-500 block">Es $45.000 COP</small>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Categoría *</label>
                  <select
                    value={tempProduct.category || "Cabello"}
                    onChange={(e) => setTempProduct({ ...tempProduct, category: e.target.value as Product["category"] })}
                    className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="Cabello">Cabello</option>
                    <option value="Barba">Barba</option>
                    <option value="Afeitado">Afeitado</option>
                    <option value="Combos">Combos</option>
                  </select>
                </div>

                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Estado de Disponibilidad *</label>
                  <select
                    value={tempProduct.status || "available"}
                    onChange={(e) => setTempProduct({ ...tempProduct, status: e.target.value as Product["status"] })}
                    className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="available">Disponible</option>
                    <option value="out-of-stock">Agotado</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-gray-400">Descripción detallada *</label>
                <textarea
                  rows={2}
                  required
                  value={tempProduct.description || ""}
                  onChange={(e) => setTempProduct({ ...tempProduct, description: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white"
                  placeholder="Describe beneficios, tipo de acabado y modo de empleo..."
                />
              </div>

              {/* Imagen Selector */}
              <div className="space-y-2 border-t border-white/5 pt-3">
                <label className="text-[10px] uppercase font-bold text-gray-400">Imagen del Producto *</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setImageTab("file")}
                    className={`flex-1 py-1.5 rounded text-center border font-bold ${
                      imageTab === "file" 
                        ? "bg-[#d4af37]/10 border-[#d4af37] text-[#d4af37]" 
                        : "border-white/5 bg-black/50 text-gray-400"
                    }`}
                  >
                    Subir Foto Local
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageTab("url")}
                    className={`flex-1 py-1.5 rounded text-center border font-bold ${
                      imageTab === "url" 
                        ? "bg-[#d4af37]/10 border-[#d4af37] text-[#d4af37]" 
                        : "border-white/5 bg-black/50 text-gray-400"
                    }`}
                  >
                    Enlace de Internet (URL)
                  </button>
                </div>

                {imageTab === "file" ? (
                  <div className="p-4 border border-dashed border-white/15 bg-black/10 rounded text-center space-y-2 relative">
                    <span className="block text-gray-400">Seleccione un archivo de imagen</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLocalImageUpload}
                      className="text-xs text-gray-500 w-full"
                    />
                  </div>
                ) : (
                  <input
                    type="url"
                    value={tempProduct.image || ""}
                    onChange={(e) => setTempProduct({ ...tempProduct, image: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-[#d4af37]"
                  />
                )}

                {tempProduct.image && (
                  <div className="flex items-center gap-3 p-2 bg-black/30 border border-white/5 rounded">
                    <img
                      src={tempProduct.image}
                      alt="Vista Previa"
                      className="w-12 h-12 object-contain rounded bg-black"
                    />
                    <span className="text-[9px] text-gray-500 truncate max-w-xs">{tempProduct.image}</span>
                  </div>
                )}

              </div>

              <div className="px-6 py-4 bg-black/50 border-t border-white/5 -mx-6 -mb-6 flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 border border-white/10 rounded hover:bg-white/5 text-gray-300 font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-[#d4af37] to-[#aa841c] text-black font-extrabold uppercase rounded"
                >
                  Guardar Producto
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
