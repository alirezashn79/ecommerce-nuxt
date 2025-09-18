<script setup lang="ts">
import type { TabsItem } from "@nuxt/ui";

const items = ref<TabsItem[]>([
  {
    label: "Account",
    icon: "i-lucide-user",
    content: "This is the account content.",
  },
  {
    label: "Password",
    icon: "i-lucide-lock",
    content: "This is the password content.",
  },
]);
const value = ref(true);
const value2 = ref([25, 75]);
</script>

<template>
  <UApp>
    <NuxtPage />
    <h1 class="text-primary text-3xl font-bold underline">Hello world!</h1>
    <UButton color="primary" variant="outline">re</UButton>
    <span class="text-dimmed">Dimmed</span>
    <span class="text-muted">Muted</span>
    <span class="text-toned">Toned</span>
    <span class="text-default">Text</span>
    <span class="text-highlighted">Highlighted</span>
    <span class="text-inverted bg-inverted">Inverted</span>
    <UTabs :items="items" variant="link" class="w-full" />
    <UCheckbox default-value />
    <USwitch v-model="value" />
    <USlider v-model="value2" />
    <SvgoIcon
      name="my-icon:iconcontactsocialwhatsapp3"
      class="text-primary h-10 w-10"
    />
    <h1>test</h1>
    <h2>test</h2>
    <h3>test</h3>
    <h4>test</h4>
    <h5>test</h5>
    <h6>test</h6>
    <p>
      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Labore quo
      facilis dolore aperiam earum sunt consequuntur quis sit perspiciatis eius
      in fugiat magni temporibus molestias, eligendi inventore. Dolore, fugiat
      vel?
    </p>
    <hr class="lead" />
    <small
      >Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quos architecto
      aperiam ullam amet atque maxime alias doloremque laboriosam.
      Exercitationem, temporibus architecto! Eveniet eligendi dignissimos,
      ratione rerum repellendus non fugiat atque.</small
    >
    <hr />
    <span>
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vel explicabo
      similique vero quam hic odit. Accusantium repudiandae tempore enim ab,
      commodi hic eos dicta, fuga cumque culpa obcaecati quisquam! Ut!
    </span>
  </UApp>
</template>
