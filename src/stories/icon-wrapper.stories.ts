import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import IconWrapper from '@/components/ui/icon-wrapper.component';

const meta = {
  title: 'Icon Wrapper',
  component: IconWrapper,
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
} satisfies Meta<typeof IconWrapper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: '$',
    bgColor: true,
    variant: "square"
  },
};
