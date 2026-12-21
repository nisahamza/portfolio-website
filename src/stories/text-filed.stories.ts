import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import TextField from '@/components/ui/text-field.component';

const meta: Meta<typeof TextField> = {
    title: "UI/TextField",
    component: TextField,
    tags: ["autodocs"],
    argTypes: {
        type: {
            control: "select",
            options: ["text", "email"],
        },
        required: {
            control: "boolean",
        },
    },
};

export default meta;

type Story = StoryObj<typeof TextField>;

export const Default: Story = {
    args: {
        label: "Name",
        name: "name",
        placeholder: "Enter your name",
    },
};

export const Email: Story = {
    args: {
        label: "Email",
        name: "email",
        type: "email",
        placeholder: "Enter your email",
    },
};

export const Required: Story = {
    args: {
        label: "Name",
        name: "name",
        placeholder: "Enter your name",
        required: true,
    },
};
