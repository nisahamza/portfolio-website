import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Button from '@/components/ui/button.component';

const meta = {
  title: 'Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
        control: 'select',
    }   
  },
  args: { },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'this is button',
    type: "button",
    prefix: "+",
    variant: "primary",
  },
};
