import { FeaturedCat } from "./FeaturedCat"

export function CatCard({ url }) {
    return (
        <div>
            <FeaturedCat url={url} />
        </div>
    )
}