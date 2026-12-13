import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Card from '@/components/ui/card.component';

const meta = {
  title: 'Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    bgColor: {
      control: 'select',
    }   
  },
  args: { },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'this is Card',
    bgColor: "primary",
    outlined: "secondary"
  },
};
