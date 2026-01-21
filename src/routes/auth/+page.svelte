<script lang="ts">
    import * as Card from "$lib/components/ui/card/index.js";
    import { Button, buttonVariants } from "$lib/components/ui/button/index.js";
    import * as Dialog from "$lib/components/ui/dialog/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import { Label } from "$lib/components/ui/label/index.js";
    import { Separator } from "$lib/components/ui/separator/index.js";
    import authClient from "$lib/client/utils/auth-client";
    import { toast } from "svelte-sonner";
    import { invalidateAll } from "$app/navigation";

    let loginModalOpen = $state(false);
    let registerModalOpen = $state(false);

    let usernameRegister = $state("");
    let emailRegister = $state("");
    let passwordRegister = $state("");

    let emailLogin = $state("");
    let passwordLogin = $state("");

    let loading = $state(false);

    async function login() {
        loading = true;
        const email = emailLogin;
        const password = passwordLogin;

        const { error } = await authClient.signIn.email({
            email: email,
            password: password,
        });
        if (error) {
            toast.error(error.message || "Cannot login");
            return;
        }


        toast.success("Succesfully logged in");
        loginModalOpen = false;
        loading = false;
        await invalidateAll();
    }

    async function register() {
        loading = true;
        const username = usernameRegister;
        const password = passwordRegister;
        const email = emailRegister;
        const { error } = await authClient.signUp.email({
            email: email,
            password: password,
            name: username,
        });

        if (error) {
            toast.error(error.message || "Cannot signup");
            return;
        }

        toast.success("Succesfully signed up");
        registerModalOpen = false;

        loading = false
        await invalidateAll();
    }
</script>

<Dialog.Root open={loginModalOpen}>
    <Dialog.Content class="sm:max-w-106.25">
        <Dialog.Header>
            <Dialog.Title>Login</Dialog.Title>
        </Dialog.Header>
        <div class="grid gap-4">
            <div class="grid gap-3">
                <Label for="login-email">Email</Label>
                <Input disabled={loading} bind:value={emailLogin} id="login-email" name="email" />
            </div>
            <div class="grid gap-3">
                <Label for="login-password">Password</Label>
                <Input
                    bind:value={passwordLogin}
                    disabled={loading}
                    id="login-password"
                    name="password"
                    type="password"
                />
            </div>
        </div>
        <Dialog.Footer>
            <Dialog.Close class={buttonVariants({ variant: "outline" })}>
                Cancel
            </Dialog.Close>
            <Button disabled={loading} onclick={login}>Login</Button>
        </Dialog.Footer>
    </Dialog.Content>
</Dialog.Root>

<div class="size-full flex items-center justify-center">
    <Card.Root class="-my-4 w-full max-w-sm">
        <Card.Header>
            <Card.Title>Login to your account</Card.Title>
        </Card.Header>
        <Card.Footer class="flex-col gap-2">
            <Button class="w-full" variant="secondary" onclick={() => {
                loginModalOpen = true;
            }}>Login</Button>
            <Button class="w-full" onclick={() => {
                registerModalOpen = true;
            }}>Register</Button>
            <Separator />
            <Button variant="outline" class="w-full">Login with Google</Button>
        </Card.Footer>
    </Card.Root>
</div>

<Dialog.Root open={registerModalOpen}>
    <Dialog.Content class="sm:max-w-106.25">
        <Dialog.Header>
            <Dialog.Title>Edit profile</Dialog.Title>
            <Dialog.Description>
                Make changes to your profile here. Click save when you&apos;re
                done.
            </Dialog.Description>
        </Dialog.Header>
        <div class="grid gap-4">
            <div class="grid gap-3">
                <Label for="register-email">Email</Label>
                <Input
                    disabled={loading}
                    id="register-email"
                    name="email"
                    type="email"
                    bind:value={emailRegister}
                />
            </div>
            <div class="grid gap-3">
                <Label for="username">Username</Label>
                <Input
                    disabled={loading}
                    id="register-username"
                    name="username"
                    bind:value={usernameRegister}
                />
            </div>
            <div class="grid gap-3">
                <Label for="register-password">Password</Label>
                <Input
                    disabled={loading}
                    id="register-password"
                    name="password"
                    type="password"
                    bind:value={passwordRegister}
                />
            </div>
        </div>
        <Dialog.Footer>
            <Dialog.Close class={buttonVariants({ variant: "outline" })}>
                Cancel
            </Dialog.Close>
            <Button disabled={loading} type="button" onclick={register}>Register</Button>
        </Dialog.Footer>
    </Dialog.Content>
</Dialog.Root>
