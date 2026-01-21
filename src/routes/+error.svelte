<script lang="ts">
    import { page } from "$app/state";
    import Button from "$lib/components/ui/button/button.svelte";
    import { Status } from "nice-grpc";
</script>

<!-- <h1>{page.error?.code}: {page.error?.message}: {page.error?.type}</h1> -->
<main
    class="grid h-full place-items-center bg-muted px-6 py-24 sm:py-32 lg:px-8"
>
    <div class="text-center">
        <p class="text-base font-semibold text-muted-foreground">{ page.error?.code }</p>
        <h1
            class="mt-4 text-5xl font-semibold tracking-tight text-balance text-primary sm:text-7xl"
        >
            {#if page.error?.code}
                { Object.values(Status)[page.error.code] }
            {:else}
                UNKNOWN
            {/if}
        </h1>
        <p
            class="mt-6 text-lg font-medium text-pretty text-muted-foreground sm:text-xl/8"
        >
            { page.error?.message }
        </p>
        <div class="mt-10 flex items-center justify-center gap-x-6">
            <a class="contents" href="/">
                <Button variant="default">
                    Go back home
                </Button>
            </a>
            <Button variant="outline">
                Contact support 
            </Button>
        </div>
    </div>
</main>
