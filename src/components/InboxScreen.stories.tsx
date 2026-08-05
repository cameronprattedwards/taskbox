import type { Meta, StoryObj } from "@storybook/react-vite";
import { waitFor, waitForElementToBeRemoved } from "storybook/test";
import { http, HttpResponse } from "msw";
import { MockedState } from "./TaskList.stories";
import { Provider } from "react-redux";
import InboxScreen from "./InboxScreen";
import store from "../lib/store";

const meta = {
  component: InboxScreen,
  title: "InboxScreen",
  decorators: [(story) => <Provider store={store}>{story()}</Provider>],
  tags: ["autodocs"],
} satisfies Meta<typeof InboxScreen>;

export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get("https://jsonplaceholder.typicode.com/todos?userId=1", () => {
          return HttpResponse.json(MockedState.tasks);
        }),
      ],
    },
  },
  play: async ({ canvas, userEvent }) => {
    await waitForElementToBeRemoved(await canvas.findByTestId("loading"));
    await waitFor(async () => {
      await userEvent.click(canvas.getByLabelText("pinTask-1"));
      await userEvent.click(canvas.getByLabelText("pinTask-3"));
    });
  },
};
export const Error: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get("https://jsonplaceholder.typicode.com/todos?userId=1", () => {
          return new HttpResponse(null, { status: 403 });
        }),
      ],
    },
  },
};
