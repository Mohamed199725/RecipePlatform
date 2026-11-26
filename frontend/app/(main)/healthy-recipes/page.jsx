"use client";

import { useEffect } from "react";
import { ChefHat, Leaf, Loader2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import useFetch from "@/hooks/use-fetch";
import { getHealthyRecipes } from "@/actions/recipe.actions";
import RecipeCard from "@/components/RecipeCard";

export default function HealthyRecipesPage() {
  const {
    loading,
    data: recipesData,
    fn: fetchHealthyRecipes,
  } = useFetch(getHealthyRecipes);

  useEffect(() => {
    fetchHealthyRecipes();
    // useFetch creates a new callback on each render; this fetch is mount-only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const recipes = recipesData?.recipes || [];

  return (
    <div className="min-h-screen bg-stone-50 pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">
            <Leaf className="h-9 w-9 text-emerald-700" />
          </div>
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-stone-900 tracking-tight leading-tight">
              My Healthy Recipes
            </h1>
            <p className="text-stone-600">
              Nourishing recipes you&apos;ve saved for later
            </p>
          </div>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-emerald-600 animate-spin mb-6" />
            <p className="text-stone-600">Loading your healthy recipes...</p>
          </div>
        )}

        {!loading && recipes.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.documentId}
                recipe={recipe}
                variant="list"
              />
            ))}
          </div>
        )}

        {!loading && recipes.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-emerald-200">
            <div className="bg-emerald-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Leaf className="w-10 h-10 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-stone-900 mb-2">
              No Healthy Recipes Yet
            </h2>
            <p className="text-stone-600 mb-8 max-w-md mx-auto">
              Save recipes you love with the green healthy-recipes button to
              build your nourishing recipe collection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard">
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 rounded-full">
                  <ChefHat className="w-4 h-4" />
                  Explore Recipes
                </Button>
              </Link>
              <Link href="/recipes">
                <Button
                  variant="outline"
                  className="border-stone-300 gap-2 rounded-full"
                >
                  Browse My Recipes
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
