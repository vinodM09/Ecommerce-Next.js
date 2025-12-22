"use client";

import AddToCartButton from "@/app/components/AddToCartButton";
import WishlistButton from "@/app/components/WishlistButton";

interface ProductActionsProps {
    productId: string;
    productName: string;
}

export default function ProductActions({
    productId,
    productName,
}: ProductActionsProps) {
    return (
        <div className="space-y-3">
            <AddToCartButton productId={productId} productName={productName} />
            <WishlistButton productId={productId} />
        </div>
    );
}
