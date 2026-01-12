<script lang="ts">
    import Button from '$lib/components/ui/button/button.svelte';

    let { data } = $props();
</script>

<div class="">
    <Button></Button>
    {#each data.tasks as task, index}
        <div class="w-full">{ task } { index }</div>
    {/each}
</div>
