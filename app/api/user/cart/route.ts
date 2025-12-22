import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db-config';
import User from '@/models/User';
import Product from '@/models/Product';
import { getSession } from '@/lib/session';

export async function GET() {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        await connectDB();

        const user = await User.findById(session.userId)
            .populate('cart.product')
            .select('-password');

        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ cart: user.cart });
    } catch (error) {
        console.error('Get cart error:', error);
        return NextResponse.json(
            { error: 'Failed to get cart' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { productId, quantity = 1 } = await request.json();

        if (!productId) {
            return NextResponse.json(
                { error: 'Product ID is required' },
                { status: 400 }
            );
        }

        await connectDB();

        const user = await User.findById(session.userId);
        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        // Check if product already in cart
        const existingItem = user.cart.find(
            (item: { product: { toString: () => string }; quantity: number }) => item.product.toString() === productId
        );

        if (existingItem) {
            // Update quantity
            existingItem.quantity += quantity;
        } else {
            // Add new item
            user.cart.push({ product: productId, quantity });
        }

        await user.save();
        await user.populate('cart.product');

        return NextResponse.json({
            message: 'Product added to cart',
            cart: user.cart,
        });
    } catch (error) {
        console.error('Add to cart error:', error);
        return NextResponse.json(
            { error: 'Failed to add to cart' },
            { status: 500 }
        );
    }
}

export async function PUT(request: NextRequest) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { productId, quantity } = await request.json();

        if (!productId || !quantity) {
            return NextResponse.json(
                { error: 'Product ID and quantity are required' },
                { status: 400 }
            );
        }

        await connectDB();

        const user = await User.findById(session.userId);
        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        const cartItem = user.cart.find(
            (item: { product: { toString: () => string }; quantity: number }) => item.product.toString() === productId
        );

        if (!cartItem) {
            return NextResponse.json(
                { error: 'Product not in cart' },
                { status: 404 }
            );
        }

        cartItem.quantity = quantity;
        await user.save();
        await user.populate('cart.product');

        return NextResponse.json({
            message: 'Cart updated',
            cart: user.cart,
        });
    } catch (error) {
        console.error('Update cart error:', error);
        return NextResponse.json(
            { error: 'Failed to update cart' },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { searchParams } = new URL(request.url);
        const productId = searchParams.get('productId');

        if (!productId) {
            return NextResponse.json(
                { error: 'Product ID is required' },
                { status: 400 }
            );
        }

        await connectDB();

        const user = await User.findById(session.userId);
        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        user.cart = user.cart.filter(
            (item: { product: { toString: () => string }; quantity: number }) => item.product.toString() !== productId
        );

        await user.save();
        await user.populate('cart.product');

        return NextResponse.json({
            message: 'Product removed from cart',
            cart: user.cart,
        });
    } catch (error) {
        console.error('Remove from cart error:', error);
        return NextResponse.json(
            { error: 'Failed to remove from cart' },
            { status: 500 }
        );
    }
}
