<script lang="ts">
    import Input from "$lib/components/ui/input/input.svelte";
    import Button from "$lib/components/ui/button/button.svelte";
    import { enhance } from "$app/forms";
    import * as Item from "$lib/components/ui/item/index.js";
    import { formatDate } from "$lib/client/utils/date-formatter.js";
    import Checkbox from "$lib/components/ui/checkbox/checkbox.svelte";
    import Spinner from "$lib/components/ui/spinner/spinner.svelte";
    import { X } from "@lucide/svelte";
    import { toast } from "svelte-sonner";
    import type { SubmitFunction } from "@sveltejs/kit";
    import { tick } from "svelte";

    const { data } = $props();
    let taskIDRef: HTMLInputElement | null;
    let completedRef: HTMLInputElement | null;
    let submitButtonRef: HTMLButtonElement | null = null;
    let loading: boolean = $state(false);

    let searchButtonRef: HTMLButtonElement | null = null;

    let queryCompleted: boolean | undefined = $state(undefined);

    function submitUpdateTaskCompleted(taskID: string, completed: boolean) {
        try {
            if (!taskIDRef || !completedRef || !submitButtonRef || loading) {
                return;
            }
            taskIDRef.value = taskID;
            completedRef.value = completed ? "true" : "false";

            submitButtonRef.click();
        } catch (e) {
            console.log(e);
        }
    }

    function searchSubmit() {
        console.log(searchButtonRef);
        if (!searchButtonRef) return;
        searchButtonRef.click();
    }

    const setCompleteSubmitAction: SubmitFunction = () => {
        loading = true;
        return async ({ update, result }) => {
            loading = false;
            switch (result.type) {
                case "success":
                    toast.success('Successfully update task')
                    return await update();
                case "error":
                    toast.error(result.error)
                    return await update();
                case "redirect":
                    return await update();
            }
            
            return await update();
        };
    }

    

    const deleteTaskSubmitAction: SubmitFunction = () => {
        loading = true;
        return async ({ update, result }) => {
            loading = false;
            switch (result.type) {
                case "success":
                    toast.success('Successfully deleted task')
                    return await update();
                case "error":
                    toast.error(result.error)
                    return await update();
                case "redirect":
                    return await update();
            }
        }
    }

    const addTaskSubmitAction: SubmitFunction = () => {return async ({ result, update }) => {
        switch (result.type) {
            case "success":
                toast.success('Add task to database successfully')
                return await update();
            case "error":
                toast.error(result.error)
                return await update();
            case "failure":
                toast.error('Cannot add task')
                return await update();
            case "redirect":
                return await update();
        }
    }}
</script>

<div class="size-full flex items-center justify-center">
    <div class="w-[80%] max-w-2xl mx-auto max-h-[80%] flex flex-col gap-3">
        <form
            action="?/addTask"
            method="POST"
            class="flex gap-3 w-full"
            use:enhance={addTaskSubmitAction}
        >
            <Input
                type="text"
                placeholder="What need to be done?"
                name="title"
            />
            <Button type="submit">Add</Button>
        </form>
        <div class="w-full flex flex-col-reverse gap-3 py-3 max-h-full overflow-y-auto">
            <form
                method="POST"
                action="?/setComplete"
                class="hidden"
                use:enhance={setCompleteSubmitAction}
            >
                <input name="taskID" bind:this={taskIDRef} />
                <input name="completed" bind:this={completedRef} />
                <button
                    type="submit"
                    aria-label="submit"
                    bind:this={submitButtonRef}
                ></button>
            </form>
            {#each data.tasks as task}
                <Item.Root variant="muted">
                    <Item.Content>
                        <Item.Title>
                            <span class="{ task.completed ? 'line-through text-muted-foreground':'' }">
                                {task.title}
                            </span>
                        </Item.Title>
                        <Item.Description>
                            Created in {formatDate(task.createdTime)}
                            {#if task.completed}
                                , completed at {formatDate(task.finishedTime)}
                            {/if}
                        </Item.Description>
                    </Item.Content>
                    <Item.Actions>
                        {#if !loading}
                            <Checkbox
                                checked={task.completed}
                                onCheckedChange={(_e) => {
                                    submitUpdateTaskCompleted(
                                        task.id,
                                        !task.completed,
                                    );
                                }}
                            />
                            <form
                                use:enhance={deleteTaskSubmitAction}
                                method="POST"
                                class="contents"
                                action="?/deleteTask"
                            >
                                <input
                                    type="hidden"
                                    value={task.id}
                                    name="taskID"
                                />
                                <Button
                                    variant="ghost"
                                    type="submit"
                                >
                                    <X />
                                </Button>
                            </form>
                        {:else}
                            <Spinner />
                        {/if}
                    </Item.Actions>
                </Item.Root>
            {/each}
        </div>
        <div class="w-full h-20 rounded-md flex flex-col gap-2">
            <form class="flex gap-3 w-full">
                <Input
                    type="text"
                    name="search"
                />
                
                {#if queryCompleted !== undefined}
                    <input name="completed" value={queryCompleted} type="hidden" />
                {/if}
                <button type="submit" class="hidden" bind:this={searchButtonRef} aria-label="search"></button>
                <Button type="submit">Search</Button>
            </form>
            <div class="w-full flex items-center justify-center gap-5">
                <button onclick={async () => { 
                    queryCompleted = undefined;
                    await tick();
                    searchSubmit();
                }} class="cursor-pointer rounded-md p-2 {
                    queryCompleted === undefined?'border-white border':''
                }">
                    All
                </button>

                <button onclick={async () => {
                    queryCompleted = false;
                    await tick();
                    searchSubmit();
                }} class="cursor-pointer rounded-md p-2 {
                    queryCompleted === false?'border-white border':''
                }">
                    Active
                </button>
                <button onclick={async () => {
                    queryCompleted = true;
                    await tick();
                    searchSubmit();
                }} class="cursor-pointer rounded-md p-2 {
                    queryCompleted === true?'border-white border':''
                }">
                    Completed
                </button>
            </div>
        </div>
    </div>
</div>
