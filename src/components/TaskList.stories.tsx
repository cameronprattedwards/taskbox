import type { Meta, StoryObj } from "@storybook/react-vite";
import { type TaskData } from "../types";
import { Provider } from "react-redux";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import TaskList from "./TaskList";
import * as TaskStories from "./Task.stories";

export const MockedState = {
  tasks: [
    { ...TaskStories.Default.args.task, id: "1", title: "Task 1" },
    { ...TaskStories.Default.args.task, id: "2", title: "Task 2" },
    { ...TaskStories.Default.args.task, id: "3", title: "Task 3" },
    { ...TaskStories.Default.args.task, id: "4", title: "Task 4" },
    { ...TaskStories.Default.args.task, id: "5", title: "Task 5" },
    { ...TaskStories.Default.args.task, id: "6", title: "Task 6" },
  ],
  status: "idle",
  error: null,
};

const MockStore = ({
  taskBoxState,
  children,
}: {
  taskBoxState: typeof MockedState;
  children: React.ReactNode;
}) => {
  return (
    <Provider
      store={configureStore({
        reducer: {
          taskbox: createSlice({
            name: "taskbox",
            initialState: taskBoxState,
            reducers: {
              updateTaskState: (state, action) => {
                const { id, newTaskState } = action.payload;
                const task = state.tasks.findIndex((task) => task.id === id);
                if (task >= 0) {
                  state.tasks[task].state = newTaskState;
                }
              },
            },
          }).reducer,
        },
      })}
    >
      {children}
    </Provider>
  );
};

const meta = {
  component: TaskList,
  title: "TaskList",
  decorators: [(story) => <div style={{ margin: "3rem" }}>{story()}</div>],
  tags: ["autodocs"],
  excludeStories: /.*MockedState$/,
  args: {
    ...TaskStories.ActionsData,
  },
} satisfies Meta<typeof TaskList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (story) => {
      return <MockStore taskBoxState={MockedState}>{story()}</MockStore>;
    },
  ],
};

export const WithPinnedTasks: Story = {
  decorators: [
    (story) => {
      const pinnedTasks: TaskData[] = [
        ...MockedState.tasks.slice(0, 5),
        { id: "6", title: "Task 6 (pinned)", state: "TASK_PINNED" },
      ];

      return (
        <MockStore taskBoxState={{ ...MockedState, tasks: pinnedTasks }}>
          {story()}
        </MockStore>
      );
    },
  ],
};

export const Loading: Story = {
  decorators: [
    (story) => {
      return (
        <MockStore taskBoxState={{ ...MockedState, status: "loading" }}>
          {story()}
        </MockStore>
      );
    },
  ],
};

export const Empty: Story = {
  decorators: [
    (story) => {
      return (
        <MockStore taskBoxState={{ ...MockedState, tasks: [] }}>
          {story()}
        </MockStore>
      );
    },
  ],
};
