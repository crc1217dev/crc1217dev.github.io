import { For, Switch, Match } from "solid-js";
export default function Artwork(props) {
  return (
    <svg
      class="art"
      viewBox="0 0 360 180"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linejoin="round"
    >
      <Switch>
        <Match when={props.index === 0}>
          <For each={[50, 21, -8]}>
            {(y) => (
              <g transform={"translate(0 " + y + ")"}>
                <path fill="#072b2a" d="M90 76v14l90 43 90-43V76" />
                <path fill="#10514a" d="M90 76l90-44 90 44-90 44z" />
                <path d="M180 120v13m-74-43 20 10m5 2 5 3" />
              </g>
            )}
          </For>
          <path fill="#43ffce" d="M180 44l51 24-51 25-51-25z" />
        </Match>
        <Match when={props.index === 1}>
          <path d="M56 90h40q16 0 16-16V62q0-16 16-16h94q16 0 16 16v56q0 16-16 16h-94q-16 0-16-16V90m126 0h67" />
          <For
            each={[
              [56, 90],
              [174, 46],
              [174, 134],
              [305, 90],
            ]}
          >
            {([x, y]) => (
              <g transform={"translate(" + x + " " + y + ")"}>
                <circle r="22" fill="#341f15" />
                <path stroke-width="4" d="M-9 0l6 6L9-7" />
              </g>
            )}
          </For>
        </Match>
        <Match when={props.index === 2}>
          <rect x="55" y="29" width="250" height="122" rx="10" fill="#041b19" />
          <path d="M55 54h250M70 42h7m6 0h7m6 0h7" />
          <path
            stroke-width="3"
            d="M70 106h42l14-14 16 21 20-46 24 67 18-46 16 18h69"
          />
        </Match>
      </Switch>
    </svg>
  );
}
