<script lang="ts">
    import { Button, buttonVariants } from "$lib/components/ui/button/index.js";
    import * as Dialog from "$lib/components/ui/dialog/index.js";
    import { Input } from "$lib/components/ui/input/index.js";
    import { Label } from "$lib/components/ui/label/index.js";

    import authClient from "$lib/client/utils/auth-client";

    let usernameRegister = $state('');
    let emailRegister = $state('');
    let passwordRegister = $state('');

    let emailLogin = $state('');
    let passwordLogin = $state('');

    async function login() {
        const email = emailLogin;
        const password = passwordLogin;

        const { data, error } = await authClient.signIn.email({
            email: email,
            password: password,
        })
        if (error) {
            console.error(error)
            return
        }

        console.log(data)
    }

    async function register() {
        const username = usernameRegister;
        const password = passwordRegister;
        const email = emailRegister;
        const { data, error } = await authClient.signUp.email({
            email: email,
            password: password,
            name: username
        })

        if (error) {
            console.error(error)
            return
        }
        console.log(data)
    }


</script>


<Dialog.Root>
    <Dialog.Trigger 
        class={buttonVariants({ variant: "outline" })}
    >
        Login
    </Dialog.Trigger>
    <Dialog.Content class="sm:max-w-106.25">
        <form method="POST" action="?/login" class="contents">
            <Dialog.Header>
                <Dialog.Title>Login</Dialog.Title>
            </Dialog.Header>
            <div class="grid gap-4">
                <div class="grid gap-3">
                    <Label for="login-email">Email</Label>
                    <Input
                        bind:value="{emailLogin}"
                        id="login-email"
                        name="email"
                    />
                </div>
                <div class="grid gap-3">
                    <Label for="login-password">Password</Label>
                    <Input
                        bind:value="{passwordLogin}"
                        id="login-password"
                        name="password"
                        type="password"
                    />
                </div>
            </div>
            <Dialog.Footer>
                <Dialog.Close 
                    class={buttonVariants({ variant: "outline" })}
                >
                    Cancel
                </Dialog.Close>
                <Button onclick={login}>Login</Button>
            </Dialog.Footer>
        </form>
        
    </Dialog.Content>
</Dialog.Root>

<Dialog.Root>
    <Dialog.Trigger 
        class={buttonVariants({ variant: "outline" })}
    >
        Register
    </Dialog.Trigger>
    <Dialog.Content class="sm:max-w-106.25">
        <Dialog.Header>
            <Dialog.Title>Edit profile</Dialog.Title>
            <Dialog.Description>
                Make changes to your profile here. Click save when
                you&apos;re done.
            </Dialog.Description>
        </Dialog.Header>
        <form method="POST" action="?/register" class="contents">
            <div class="grid gap-4">

                <div class="grid gap-3">
                    <Label for="register-email">Email</Label>
                    <Input
                        id="register-email"
                        name="email"
                        type="email"
                        bind:value="{emailRegister}"
                    />
                </div>
                <div class="grid gap-3">
                    <Label for="username">Username</Label>
                    <Input
                        id="register-username"
                        name="username"
                        bind:value="{usernameRegister}"
                    />
                </div>
                <div class="grid gap-3">
                    <Label for="register-password">Password</Label>
                    <Input
                        id="register-password"
                        name="password"
                        type="password"
                        bind:value="{passwordRegister}"
                    />
                </div>
            </div>
            <Dialog.Footer>
                <Dialog.Close 
                    class={buttonVariants({ variant: "outline" })}
                >
                    Cancel
                </Dialog.Close>
                <Button onclick={register}>Register</Button>
            </Dialog.Footer>

        </form>
    </Dialog.Content>
</Dialog.Root>
