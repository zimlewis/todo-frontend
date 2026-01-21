<script lang="ts">
    import "./layout.css";
    import favicon from "$lib/assets/favicon.svg";
    import { Toaster } from "$lib/components/ui/sonner/index.js";
    import * as NavigationMenu from "$lib/components/ui/navigation-menu/index.js";
    import type { HTMLAttributes } from "svelte/elements";
    import { cn } from "$lib/utils";
    import { navigationMenuTriggerStyle } from "$lib/components/ui/navigation-menu/navigation-menu-trigger.svelte";
    import authClient from "$lib/client/utils/auth-client";
    import { toast } from "svelte-sonner";
    import { invalidateAll } from "$app/navigation";

    let { children, data }  = $props();

    type ListItemProps = HTMLAttributes<HTMLAnchorElement> & {
        title: string;
        href: string;
        content: string;
    };

    async function logout() {
        const { error } = await authClient.signOut();   
        if (error !== null) {
            toast.error('Cannot logout');
        }
        else {
            toast.success('Logged out successfully');
            await invalidateAll();
        }
    }

</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<Toaster />

<div class="h-dvh w-full flex items-center flex-col">
    {#snippet ListItem({
        title,
        content,
        href,
        class: className,
        ...restProps
    }: ListItemProps)}
        <li>
            <NavigationMenu.Link>
                {#snippet child()}
                    <a
                        {href}
                        class={cn(
                            "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none",
                            className,
                        )}
                        {...restProps}
                    >
                        <div class="text-sm leading-none font-medium">
                            {title}
                        </div>
                        <p
                            class="text-muted-foreground line-clamp-2 text-sm leading-snug"
                        >
                            {content}
                        </p>
                    </a>
                {/snippet}
            </NavigationMenu.Link>
        </li>
    {/snippet}

    <NavigationMenu.Root viewport={false}>
        <NavigationMenu.List class="flex-wrap">
            <NavigationMenu.Item>
                <NavigationMenu.Link>
                    {#snippet child()}
                        <a href="/" class={navigationMenuTriggerStyle()}
                            >Home</a
                        >
                    {/snippet}
                </NavigationMenu.Link>
            </NavigationMenu.Item>
            {#if data.token !== null && data.token !== ''}
                <NavigationMenu.Item>
                    <NavigationMenu.Link>
                        {#snippet child()}
                            <a href="/task" class={navigationMenuTriggerStyle()}
                                >Task</a
                            >
                        {/snippet}
                    </NavigationMenu.Link>
                </NavigationMenu.Item>
                <NavigationMenu.Item>
                    <NavigationMenu.Link>
                        {#snippet child()}
                            <button onclick={logout} class={navigationMenuTriggerStyle()}>
                                Logout
                            </button>
                        {/snippet}
                    </NavigationMenu.Link>
                </NavigationMenu.Item>
            {:else}
                <NavigationMenu.Item>
                    <NavigationMenu.Link>
                        {#snippet child()}
                            <a href="/auth" class={navigationMenuTriggerStyle()}
                                >Login / Register</a
                            >
                        {/snippet}
                    </NavigationMenu.Link>
                </NavigationMenu.Item>
            {/if}
            <!-- <NavigationMenu.Item> -->
            <!--     <NavigationMenu.Trigger>Home</NavigationMenu.Trigger> -->
            <!--     <NavigationMenu.Content> -->
            <!--         <ul -->
            <!--             class="grid gap-2 p-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]" -->
            <!--         > -->
            <!--             {@render ListItem({ -->
            <!--                 href: "/docs", -->
            <!--                 title: "Introduction", -->
            <!--                 content: -->
            <!--                     "Re-usable components built using Bits UI and Tailwind CSS.", -->
            <!--             })} -->
            <!--             {@render ListItem({ -->
            <!--                 href: "/docs/installation", -->
            <!--                 title: "Installation", -->
            <!--                 content: -->
            <!--                     "How to install dependencies and structure your app.", -->
            <!--             })} -->
            <!--             {@render ListItem({ -->
            <!--                 href: "/docs/components/typography", -->
            <!--                 title: "Typography", -->
            <!--                 content: -->
            <!--                     "Styles for headings, paragraphs, lists...etc", -->
            <!--             })} -->
            <!--         </ul> -->
            <!--     </NavigationMenu.Content> -->
            <!-- </NavigationMenu.Item> -->
        </NavigationMenu.List>
    </NavigationMenu.Root>
    <div class="size-full">
        {@render children?.()}
    </div>
</div>
