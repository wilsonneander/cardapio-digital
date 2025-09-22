"use client"

import { useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ShoppingCart,
  Search,
  Plus,
  Minus,
  ArrowLeft,
  Star,
  Menu,
  X,
  Bell,
  Check,
  Instagram,
  MessageCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface MenuItem {
  id: string
  name: string
  description: string
  detailedDescription: string
  price: number
  image: string
  category: string
  popular?: boolean
}

interface CartItem extends MenuItem {
  quantity: number
}

const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "McOferta Média Big Mac",
    description: "Hambúrguer icônico com molho especial",
    detailedDescription:
      "Experimente essa combinação que está irresistível. McOferta Média do Big Mac com 1, 2 ou 3 Carnes a sua escolha + Batata Média + Refrigerante 500ml com aquele sabor inconfundível do nosso clássico",
    price: 41.9,
    image: "/classic-burger.png",
    category: "hamburguer",
    popular: true,
  },
  {
    id: "2",
    name: "McFlurry Ovomaltine Rock",
    description: "Sobremesa cremosa com Ovomaltine",
    detailedDescription:
      "McFlurry cremoso com pedaços crocantes de Ovomaltine Rock, uma explosão de sabor que vai te conquistar. Perfeito para finalizar sua refeição.",
    price: 20.9,
    image: "/classic-coca-cola.png",
    category: "sobremesas",
    popular: true,
  },
  {
    id: "3",
    name: "McLanche Feliz com Hambúrguer",
    description: "Refeição completa para crianças",
    detailedDescription:
      "McLanche Feliz completo com hambúrguer, batata pequena, bebida e brinde especial. Diversão garantida para a criançada!",
    price: 35.8,
    image: "/bacon-burger.png",
    category: "mclanche",
    popular: true,
  },
  {
    id: "4",
    name: "Combo dos Clássicos 2 Sanduíches",
    description: "Dois sanduíches clássicos em combo",
    detailedDescription:
      "Combo especial com dois sanduíches clássicos, batatas médias e refrigerantes. Ideal para compartilhar ou matar aquela fome grande.",
    price: 59.7,
    image: "/classic-burger.png",
    category: "combos",
    popular: true,
  },
  {
    id: "5",
    name: "McOferta Média Tasty Turbo 1 Carne",
    description: "Hambúrguer Tasty com 1 carne",
    detailedDescription:
      "McOferta Média do novo Tasty Turbo com 1 carne suculenta, queijo derretido, alface, tomate e molho especial. Acompanha batata média e refrigerante.",
    price: 51.5,
    image: "/bacon-burger.png",
    category: "hamburguer",
    popular: true,
  },
  {
    id: "6",
    name: "McLanche Feliz - Outras Opções",
    description: "Outras opções do McLanche Feliz",
    detailedDescription:
      "McLanche Feliz com diferentes opções de sanduíches, acompanhamentos saudáveis e brindes colecionáveis. Alegria garantida!",
    price: 38.5,
    image: "/bacon-burger.png",
    category: "mclanche",
    popular: true,
  },
  {
    id: "7",
    name: "Pizza Margherita",
    description: "Pizza clássica italiana",
    detailedDescription:
      "Pizza tradicional com molho de tomate artesanal, mussarela de primeira qualidade e manjericão fresco. Massa crocante preparada diariamente.",
    price: 32.9,
    image: "/pizza-margherita.png",
    category: "pizza",
  },
  {
    id: "8",
    name: "Pizza Pepperoni",
    description: "Pizza com pepperoni premium",
    detailedDescription:
      "Pizza com molho especial da casa, mussarela premium e fatias generosas de pepperoni importado. Sabor marcante e irresistível.",
    price: 38.9,
    image: "/pepperoni-pizza.png",
    category: "pizza",
  },
  {
    id: "9",
    name: "Batata Frita Média",
    description: "Porção de batatas crocantes",
    detailedDescription:
      "Batatas selecionadas, cortadas na medida certa e fritas até ficarem douradas e crocantes. Temperadas com sal especial da casa.",
    price: 18.9,
    image: "/crispy-french-fries.png",
    category: "acompanhamentos",
  },
  {
    id: "10",
    name: "Coca-Cola 500ml",
    description: "Refrigerante gelado",
    detailedDescription:
      "Coca-Cola gelada de 500ml, a combinação perfeita para acompanhar sua refeição. Refrescante e saborosa.",
    price: 8.9,
    image: "/classic-coca-cola.png",
    category: "bebidas",
  },
]

const categories = [
  { id: "destaques", name: "Destaques" },
  { id: "lancamentos", name: "Lançamentos" },
  { id: "promocoes", name: "Promoções" },
  { id: "hamburguer", name: "Hambúrguers" },
  { id: "pizza", name: "Pizzas" },
  { id: "combos", name: "Combos" },
  { id: "mclanche", name: "McLanche Feliz" },
  { id: "acompanhamentos", name: "Acompanhamentos" },
  { id: "bebidas", name: "Bebidas" },
  { id: "sobremesas", name: "Sobremesas" },
]

export default function MobileMenuApp() {
  const [activeCategory, setActiveCategory] = useState("destaques")
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [showCart, setShowCart] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedQuantity, setSelectedQuantity] = useState(1)
  const [showSlideMenu, setShowSlideMenu] = useState(false)
  const [waiterCalled, setWaiterCalled] = useState(false)
  const [showWaiterAnimation, setShowWaiterAnimation] = useState(false)
  const [showAddProductModal, setShowAddProductModal] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    detailedDescription: "",
    price: "",
    category: "",
    image: "",
  })
  const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

  const popularItems = menuItems.filter((item) => item.popular)

  const getFilteredItems = () => {
    let items =
      activeCategory === "destaques"
        ? popularItems
        : activeCategory === "lancamentos"
          ? menuItems.slice(0, 4)
          : activeCategory === "promocoes"
            ? menuItems.filter((item) => item.popular).slice(0, 3)
            : menuItems.filter((item) => item.category === activeCategory)

    if (searchQuery.trim()) {
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    return items
  }

  const filteredItems = getFilteredItems()

  const addToCart = (item: MenuItem, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((cartItem) => cartItem.id === item.id)
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + quantity } : cartItem,
        )
      }
      return [...prev, { ...item, quantity }]
    })
  }

  const updateCartQuantity = (id: string, change: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === id) {
            const newQuantity = item.quantity + change
            return newQuantity > 0 ? { ...item, quantity: newQuantity } : item
          }
          return item
        })
        .filter((item) => item.quantity > 0)
    })
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const scrollToCategory = (categoryId: string) => {
    const element = categoryRefs.current[categoryId]
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
    setActiveCategory(categoryId)
  }

  const callWaiter = () => {
    setShowSlideMenu(false)
    setShowWaiterAnimation(true)

    setTimeout(() => {
      setShowWaiterAnimation(false)
      setWaiterCalled(true)

      setTimeout(() => {
        setWaiterCalled(false)
      }, 4000)
    }, 2000)
  }

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      alert("Por favor, preencha todos os campos obrigatórios")
      return
    }

    const product: MenuItem = {
      id: Date.now().toString(),
      name: newProduct.name,
      description: newProduct.description,
      detailedDescription: newProduct.detailedDescription || newProduct.description,
      price: Number.parseFloat(newProduct.price),
      category: newProduct.category,
      image: newProduct.image || "/placeholder.svg",
    }

    menuItems.push(product)
    setNewProduct({
      name: "",
      description: "",
      detailedDescription: "",
      price: "",
      category: "",
      image: "",
    })
    setShowAddProductModal(false)
    alert("Produto adicionado com sucesso!")
  }

  return (
    <div className="min-h-screen bg-background">
      {showWaiterAnimation && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 animate-in fade-in duration-300" />
          <div className="relative z-10 flex flex-col items-center justify-center">
            <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center animate-in zoom-in duration-500 shadow-2xl">
              <Check className="h-16 w-16 text-white animate-in zoom-in duration-700 delay-300" />
            </div>
            <p className="text-white text-xl font-semibold mt-6 animate-in slide-in-from-bottom duration-500 delay-500">
              Garçom solicitado
            </p>
          </div>
        </div>
      )}

      {showSlideMenu && <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowSlideMenu(false)} />}

      <div
        className={cn(
          "fixed top-0 left-0 h-full w-80 bg-background shadow-xl z-50 transform transition-transform duration-300 ease-in-out border-r-4 border-red-500",
          showSlideMenu ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-gray-800">Menu</h2>
            <Button
              variant="ghost"
              size="sm"
              className="hover:bg-red-500 hover:text-white transition-colors rounded-full p-2"
              onClick={() => setShowSlideMenu(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="space-y-4">
            <Button
              variant="ghost"
              className="w-full justify-start text-left p-4 h-auto hover:bg-red-500 hover:text-white transition-colors group border border-red-200 hover:border-red-500"
              onClick={() => {
                setShowSlideMenu(false)
                scrollToCategory("destaques")
              }}
            >
              <div>
                <div className="font-medium text-gray-800 group-hover:text-white">Cardápio</div>
                <div className="text-sm text-gray-500 group-hover:text-white/80">Ver todos os produtos</div>
              </div>
            </Button>

            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start text-left p-4 h-auto transition-colors group border border-red-200 hover:border-red-500",
                waiterCalled
                  ? "bg-green-100 text-green-800 border-green-200 hover:bg-green-200"
                  : "hover:bg-red-500 hover:text-white",
              )}
              onClick={callWaiter}
            >
              <div className="flex items-center gap-3">
                <Bell
                  className={cn("h-5 w-5", waiterCalled ? "text-green-600" : "text-gray-600 group-hover:text-white")}
                />
                <div>
                  <div
                    className={cn(
                      "font-medium",
                      waiterCalled ? "text-green-800" : "text-gray-800 group-hover:text-white",
                    )}
                  >
                    {waiterCalled ? "Garçom Chamado!" : "Chamar Garçom"}
                  </div>
                  <div
                    className={cn(
                      "text-sm",
                      waiterCalled ? "text-green-600" : "text-gray-500 group-hover:text-white/80",
                    )}
                  >
                    {waiterCalled ? "Aguarde, ele está a caminho" : "Solicitar atendimento"}
                  </div>
                </div>
              </div>
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start text-left p-4 h-auto hover:bg-red-500 hover:text-white transition-colors group border border-red-200 hover:border-red-500"
              onClick={() => {
                setShowSlideMenu(false)
                setShowCart(true)
              }}
            >
              <div className="flex items-center gap-3">
                <ShoppingCart className="h-5 w-5 text-gray-600 group-hover:text-white" />
                <div>
                  <div className="font-medium text-gray-800 group-hover:text-white">Carrinho</div>
                  <div className="text-sm text-gray-500 group-hover:text-white/80">
                    {getTotalItems()} {getTotalItems() === 1 ? "item" : "itens"}
                  </div>
                </div>
              </div>
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start text-left p-4 h-auto hover:bg-red-500 hover:text-white transition-colors group border border-red-200 hover:border-red-500"
              onClick={() => {
                setShowSlideMenu(false)
                setShowAddProductModal(true)
              }}
            >
              <div className="flex items-center gap-3">
                <Plus className="h-5 w-5 text-gray-600 group-hover:text-white" />
                <div>
                  <div className="font-medium text-gray-800 group-hover:text-white">Adicionar Produto</div>
                  <div className="text-sm text-gray-500 group-hover:text-white/80">Cadastrar novo item</div>
                </div>
              </div>
            </Button>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  className="flex-1 p-4 h-auto hover:bg-red-500 hover:text-white transition-colors group border border-red-200 hover:border-red-500"
                  onClick={() => window.open("https://www.instagram.com/neander.tech/", "_blank")}
                >
                  <div className="flex flex-col items-center gap-2">
                    <Instagram className="h-6 w-6 text-gray-600 group-hover:text-white" />
                    <span className="text-xs text-gray-600 group-hover:text-white">Instagram</span>
                  </div>
                </Button>
                <Button
                  variant="ghost"
                  className="flex-1 p-4 h-auto hover:bg-red-500 hover:text-white transition-colors group border border-red-200 hover:border-red-500"
                  onClick={() => window.open("https://wa.me/5541996151290", "_blank")}
                >
                  <div className="flex flex-col items-center gap-2">
                    <MessageCircle className="h-6 w-6 text-gray-600 group-hover:text-white" />
                    <span className="text-xs text-gray-600 group-hover:text-white">WhatsApp</span>
                  </div>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-40 bg-primary text-primary-foreground">
        <div className="flex items-center gap-3 p-4">
          <Button
            variant="ghost"
            size="sm"
            className="text-primary-foreground hover:bg-primary-foreground/20"
            onClick={() => setShowSlideMenu(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar em McDonald's Mueller (som)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background text-foreground border-0"
            />
          </div>
        </div>

        <ScrollArea className="w-full">
          <div className="flex gap-1 px-4 pb-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "secondary" : "ghost"}
                size="sm"
                className={cn(
                  "flex-shrink-0 text-sm font-medium",
                  activeCategory === category.id
                    ? "bg-primary-foreground text-primary"
                    : "text-primary-foreground hover:bg-primary-foreground/20",
                )}
                onClick={() => scrollToCategory(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="pb-20">
        <div ref={(el) => (categoryRefs.current["destaques"] = el)} className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <Star className="h-5 w-5 text-warning" />
            <h2 className="text-xl font-bold">Destaques</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {(activeCategory === "destaques" ? filteredItems : popularItems).slice(0, 6).map((item) => (
              <Card key={item.id} className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                <div onClick={() => setSelectedItem(item)}>
                  <div className="aspect-square relative">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    {item.popular && (
                      <Badge className="absolute top-2 left-2 bg-warning text-warning-foreground text-xs">
                        Mais pedido
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-3">
                    <div className="text-sm font-medium mb-1 line-clamp-2">{item.name}</div>
                    <div className="text-xs text-muted-foreground mb-2 line-clamp-1">{item.description}</div>
                    <div className="text-sm font-bold text-primary">a partir de R$ {item.price.toFixed(2)}</div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {categories.slice(1).map((category) => {
          const items =
            activeCategory === category.id
              ? filteredItems
              : category.id === "lancamentos"
                ? menuItems.slice(0, 4)
                : category.id === "promocoes"
                  ? menuItems.filter((item) => item.popular).slice(0, 3)
                  : menuItems.filter((item) => item.category === category.id)

          if (items.length === 0) return null

          return (
            <div key={category.id} ref={(el) => (categoryRefs.current[category.id] = el)} className="p-4 border-t">
              <h2 className="text-xl font-bold mb-4">{category.name}</h2>
              <div className="space-y-3">
                {items.map((item) => (
                  <Card key={item.id} className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                    <div className="flex" onClick={() => setSelectedItem(item)}>
                      <div className="flex-1 p-4">
                        <div className="font-medium mb-1">{item.name}</div>
                        <div className="text-sm text-muted-foreground mb-2 line-clamp-2">{item.description}</div>
                        <div className="font-bold text-primary">a partir de R$ {item.price.toFixed(2)}</div>
                      </div>
                      <div className="w-24 h-24 flex-shrink-0 m-2">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <Dialog
        open={!!selectedItem}
        onOpenChange={() => {
          setSelectedItem(null)
          setSelectedQuantity(1)
        }}
      >
        <DialogContent className="max-w-md max-h-[90vh] p-0">
          {selectedItem && (
            <div className="flex flex-col">
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 left-4 z-10 bg-background/80 hover:bg-red-500 hover:text-white transition-colors rounded-full"
                  onClick={() => {
                    setSelectedItem(null)
                    setSelectedQuantity(1)
                  }}
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div className="aspect-video">
                  <img
                    src={selectedItem.image || "/placeholder.svg"}
                    alt={selectedItem.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="p-6 flex-1">
                <DialogHeader className="text-left p-0 mb-4">
                  <DialogTitle className="text-xl font-bold">{selectedItem.name}</DialogTitle>
                </DialogHeader>

                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{selectedItem.detailedDescription}</p>

                <div className="text-lg font-bold text-primary mb-6">
                  a partir de R$ {selectedItem.price.toFixed(2)}
                </div>

                <div className="mb-6">
                  <h3 className="font-medium mb-2">Escolha a quantidade</h3>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white bg-transparent"
                      onClick={() => setSelectedQuantity(Math.max(1, selectedQuantity - 1))}
                      disabled={selectedQuantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="font-medium text-lg w-8 text-center">{selectedQuantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white bg-transparent"
                      onClick={() => setSelectedQuantity(selectedQuantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Button
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3"
                  onClick={() => {
                    addToCart(selectedItem, selectedQuantity)
                    setSelectedItem(null)
                    setSelectedQuantity(1)
                  }}
                >
                  Adicionar R$ {(selectedItem.price * selectedQuantity).toFixed(2)}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showAddProductModal} onOpenChange={setShowAddProductModal}>
        <DialogContent className="max-w-md max-h-[90vh] p-0 mx-5 rounded-xl shadow-2xl">
          <div className="p-6">
            <DialogHeader className="mb-6">
              <div className="flex items-center justify-between">
                <DialogTitle className="text-xl font-bold text-gray-800">Adicionar Produto</DialogTitle>
              </div>
            </DialogHeader>

            <ScrollArea className="max-h-[60vh] pr-2">
              <div className="space-y-5">
                <div>
                  <Label htmlFor="name" className="text-sm font-medium text-gray-700 mb-2 block">
                    Nome do Produto *
                  </Label>
                  <Input
                    id="name"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    placeholder="Ex: Pizza Margherita"
                    className="border-gray-200 focus:border-red-500 focus:ring-red-500/20"
                  />
                </div>

                <div>
                  <Label htmlFor="description" className="text-sm font-medium text-gray-700 mb-2 block">
                    Descrição *
                  </Label>
                  <Input
                    id="description"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    placeholder="Descrição breve do produto"
                    className="border-gray-200 focus:border-red-500 focus:ring-red-500/20"
                  />
                </div>

                <div>
                  <Label htmlFor="detailedDescription" className="text-sm font-medium text-gray-700 mb-2 block">
                    Descrição Detalhada
                  </Label>
                  <Textarea
                    id="detailedDescription"
                    value={newProduct.detailedDescription}
                    onChange={(e) => setNewProduct({ ...newProduct, detailedDescription: e.target.value })}
                    placeholder="Descrição completa que aparecerá no modal do produto"
                    rows={3}
                    className="border-gray-200 focus:border-red-500 focus:ring-red-500/20 resize-none"
                  />
                </div>

                <div>
                  <Label htmlFor="price" className="text-sm font-medium text-gray-700 mb-2 block">
                    Preço *
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    placeholder="0.00"
                    className="border-gray-200 focus:border-red-500 focus:ring-red-500/20"
                  />
                </div>

                <div>
                  <Label htmlFor="category" className="text-sm font-medium text-gray-700 mb-2 block">
                    Categoria *
                  </Label>
                  <Select
                    value={newProduct.category}
                    onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
                  >
                    <SelectTrigger className="border-gray-200 focus:border-red-500 focus:ring-red-500/20">
                      <SelectValue placeholder="Selecione uma categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hamburguer">Hambúrguers</SelectItem>
                      <SelectItem value="pizza">Pizzas</SelectItem>
                      <SelectItem value="acompanhamentos">Acompanhamentos</SelectItem>
                      <SelectItem value="bebidas">Bebidas</SelectItem>
                      <SelectItem value="sobremesas">Sobremesas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="image" className="text-sm font-medium text-gray-700 mb-2 block">
                    URL da Imagem
                  </Label>
                  <Input
                    id="image"
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                    placeholder="https://exemplo.com/imagem.jpg"
                    className="border-gray-200 focus:border-red-500 focus:ring-red-500/20"
                  />
                </div>
              </div>
            </ScrollArea>

            <div className="flex gap-3 pt-6 border-t border-gray-100 mt-6">
              <Button
                variant="outline"
                className="flex-1 border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-colors bg-transparent"
                onClick={() => setShowAddProductModal(false)}
              >
                Cancelar
              </Button>
              <Button
                className="flex-1 bg-green-500 hover:bg-green-600 text-white font-medium shadow-sm"
                onClick={handleAddProduct}
              >
                Adicionar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showCart} onOpenChange={setShowCart}>
        <DialogContent className="max-w-md max-h-[90vh] p-0 mx-5 rounded-xl shadow-2xl">
          <div className="p-6">
            <DialogHeader className="mb-6">
              <div className="flex items-center justify-between">
                <DialogTitle className="text-xl font-bold text-gray-800">Seu Carrinho</DialogTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover:bg-red-500 hover:text-white transition-colors rounded-full p-2"
                  onClick={() => setShowCart(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </DialogHeader>

            {cart.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-2">Seu carrinho está vazio</p>
                <p className="text-sm text-gray-400">Adicione alguns produtos deliciosos!</p>
              </div>
            ) : (
              <>
                <ScrollArea className="max-h-[50vh] pr-2">
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-sm line-clamp-1">{item.name}</h3>
                          <p className="text-xs text-gray-500 line-clamp-1">{item.description}</p>
                          <p className="font-bold text-primary text-sm">R$ {item.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0 border-red-500 text-red-500 hover:bg-red-500 hover:text-white bg-transparent"
                            onClick={() => updateCartQuantity(item.id, -1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0 border-green-500 text-green-500 hover:bg-green-500 hover:text-white bg-transparent"
                            onClick={() => updateCartQuantity(item.id, 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                <div className="border-t border-gray-200 pt-4 mt-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-bold">Total:</span>
                    <span className="text-xl font-bold text-primary">R$ {getTotalPrice().toFixed(2)}</span>
                  </div>
                  <Button
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-3"
                    onClick={() => {
                      alert("Pedido enviado com sucesso!")
                      setCart([])
                      setShowCart(false)
                    }}
                  >
                    Finalizar Pedido
                  </Button>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {getTotalItems() > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-50">
          <Button
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 text-lg font-medium shadow-lg"
            onClick={() => setShowCart(true)}
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                <span>
                  {getTotalItems()} {getTotalItems() === 1 ? "item" : "itens"}
                </span>
              </div>
              <span>R$ {getTotalPrice().toFixed(2)}</span>
            </div>
          </Button>
        </div>
      )}
    </div>
  )
}
