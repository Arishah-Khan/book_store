"use client";
import Link from "next/link";
import { Heart, ShoppingCart, Image as ImageIcon } from "lucide-react"
import type { Book } from "../../types"
import { useCart } from "../../hooks/useCart"
import { useWishlist } from "../../hooks/useWishlist"
import { getDiscountPercent } from "../../lib/book"
import { toastApiError } from "../../lib/api-error"
import { toast } from "react-toastify";
import { useAppSelector } from "../../store/hooks"
import { useState } from "react"

interface Props {
    book: Book
}

const BookCard = ({ book }: Props) => {
    const { isLoggedIn } = useAppSelector(state => state.auth)
    const { addToCart }     = useCart()
    const { addToWishlist } = useWishlist()
    const [isHovered, setIsHovered] = useState(false)

    const currentPrice = book.discountPrice > 0 ? book.discountPrice : book.price
    const discountPercent = getDiscountPercent(book.price, currentPrice)

    const handleAddToCart = async (e: React.MouseEvent) => {
        e.preventDefault()
        if (!isLoggedIn) {
            toast.error("Please login first!")
            return
        }
        try {
            await addToCart({ bookId: book._id, quantity: 1 })
            toast.success("Added to cart!")
        } catch (error: unknown) {
            toastApiError(error, "Failed!")
        }
    }

    const handleWishlist = async (e: React.MouseEvent) => {
        e.preventDefault()
        if (!isLoggedIn) {
            toast.error("Please login first!")
            return
        }
        try {
            await addToWishlist(book._id)
            toast.success("Added to wishlist!")
        } catch (error: unknown) {
            toastApiError(error, "Failed!")
        }
    }

    const rawImages = [book.coverImage, book.thumbnail, ...(book.images?.map(i => i.url) || [])]
    const currentImage = rawImages.filter(Boolean)[0] || ""

    return (
        <Link
            href={`/books/${book._id}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                display: "block",
                background: "#fff",
                borderRadius: 20,
                border: "1px solid #f0ede9",
                overflow: "hidden",
                textDecoration: "none",
                transition: "all .25s ease",
                transform: isHovered ? "translateY(-6px)" : "translateY(0)",
                boxShadow: isHovered ? "0 12px 30px rgba(0,0,0,0.08)" : "0 2px 8px rgba(0,0,0,0.04)"
            }}
        >
            {/* ── Image Area ── */}
            <div style={{ position: "relative", width: "100%", aspectRatio: "3/4", background: "#f9fafb", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                {currentImage ? (
                    <img
                        src={currentImage}
                        alt={book.title}
                        style={{
                            width: "100%", height: "100%", objectFit: "cover", color: "transparent",
                            transition: "transform .5s ease",
                            transform: isHovered ? "scale(1.06)" : "scale(1)"
                        }}
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://placehold.co/300x400/f3f4f6/a3a3a3?text=No+Cover"
                        }}
                    />
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "#9ca3af" }}>
                        <ImageIcon size={32} />
                        <span style={{ fontSize: 12, fontWeight: 600 }}>No Cover</span>
                    </div>
                )}

                {/* Badges */}
                {discountPercent > 0 && (
                    <span style={{ position: "absolute", top: 12, left: 12, background: "#ef4444", color: "#fff", padding: "4px 10px", borderRadius: 999, fontSize: 11, fontWeight: 800, letterSpacing: "0.05em", boxShadow: "0 2px 8px rgba(239,68,68,0.4)" }}>
                        {discountPercent}% OFF
                    </span>
                )}

                {/* Wishlist */}
                <button
                    onClick={handleWishlist}
                    style={{
                        position: "absolute", top: 12, right: 12,
                        width: 34, height: 34, borderRadius: "50%", background: "#fff",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        border: "none", cursor: "pointer", color: "#9ca3af",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.1)", transition: "all .2s"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = "#ef4444"}
                    onMouseLeave={(e) => e.currentTarget.style.color = "#9ca3af"}
                >
                    <Heart size={16} />
                </button>
            </div>

            {/* ── Details Area ── */}
            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                <div>
                    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#111827", lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                        {book.title}
                    </h3>
                    <p style={{ margin: "4px 0 0", fontSize: 13, color: "#6b7280", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {book.author}
                    </p>
                </div>

                {/* Price & Action */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto", paddingTop: 4 }}>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <span style={{ fontSize: 18, fontWeight: 800, color: "#f97316", lineHeight: 1 }}>
                            Rs. {currentPrice.toLocaleString()}
                        </span>
                        {discountPercent > 0 && (
                            <span style={{ fontSize: 12, fontWeight: 500, color: "#9ca3af", textDecoration: "line-through", marginTop: 4 }}>
                                Rs. {book.price.toLocaleString()}
                            </span>
                        )}
                    </div>

                    <button
                        onClick={handleAddToCart}
                        style={{
                            display: "flex", alignItems: "center", justifyContent: "center",
                            width: 40, height: 40, borderRadius: 12, background: "#fff7ed",
                            color: "#f97316", border: "none", cursor: "pointer", transition: "all .2s"
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "#f97316"; e.currentTarget.style.color = "#fff" }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "#fff7ed"; e.currentTarget.style.color = "#f97316" }}
                    >
                        <ShoppingCart size={18} />
                    </button>
                </div>

                {/* Stock Warning */}
                {(book.stock <= 5 && book.stock > 0) ? (
                    <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "#ef4444" }}>Only {book.stock} left!</p>
                ) : book.stock === 0 ? (
                    <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "#ef4444" }}>Out of Stock</p>
                ) : null}
            </div>
        </Link>
    )
}

export default BookCard