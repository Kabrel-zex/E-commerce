"use client";
import { useParams, useRouter } from "next/navigation"
import { use } from "react";

function UniqueShop() {
    const { id } = useParams();

    const router = useRouter();
    router.push(`/seller/shops/${id}/dashboard`);
    return null;
}

export default UniqueShop
