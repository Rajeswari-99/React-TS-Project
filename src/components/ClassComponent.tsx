import React from "react";


type Props = {
  userId: number; // change this prop to see componentDidUpdate logic
};

type State = {
  loading: boolean;
  error?: string;
  userName?: string;
  tick: number;
  messages: string[];
};

class MyComponent extends React.Component<Props, State> {
  // --- instance fields ---
  private timerId: number | undefined ;
  private listRef = React.createRef<HTMLDivElement>();

  constructor(props: Props) {
    super(props);
    // ✅ initialize state here
    this.state = {
      loading: true,
      tick: 0,
      messages: ['Welcome!', 'You are logged in.'],
    };
  }

  // ✅ runs once after first render — start side effects (fetch/timers)
  async componentDidMount() {
    // start a 1-second ticking timer
    this.timerId = window.setInterval(() => {
      this.setState((s) => ({ tick: s.tick + 1 }));
    }, 1000);

    // simulate loading user data (replace with your API call)
    await this.loadUser(this.props.userId);
  }

  // ❗ runs before unmount — cleanup side effects
  componentWillUnmount() {
    if (this.timerId) window.clearInterval(this.timerId);
  }

  // ✅ only re-render if something relevant actually changed
  shouldComponentUpdate(nextProps: Props, nextState: State) {
    const propsChanged = nextProps.userId !== this.props.userId;
    const stateChanged =
      nextState.loading !== this.state.loading ||
      nextState.error !== this.state.error ||
      nextState.userName !== this.state.userName ||
       nextState.tick !== this.state.tick ||
      nextState.messages.length !== this.state.messages.length;

    return propsChanged || stateChanged;
  }

  // ✅ read DOM just before it updates; return a snapshot for componentDidUpdate
  getSnapshotBeforeUpdate(prevProps: Props, prevState: State) {
    // when new message is being added, capture current scroll position to keep it stable
    if (prevState.messages.length < this.state.messages.length && this.listRef.current) {
      const el = this.listRef.current;
      // distance from bottom
      return el.scrollHeight - el.scrollTop;
    }
    return null as number | null;
  }

  // ✅ respond to prop changes and apply effects using snapshot
  async componentDidUpdate(prevProps: Props, prevState: State, snapshot: number | null) {
    // If userId changed, refetch user
    if (prevProps.userId !== this.props.userId) {
      this.setState({ loading: true, error: undefined, userName: undefined });
      await this.loadUser(this.props.userId);
    }

    // If we have a snapshot, adjust scroll to keep user's position
    if (snapshot !== null && this.listRef.current) {
      const el = this.listRef.current;
      el.scrollTop = el.scrollHeight - snapshot;
    }
  }

  // --- helper: pretend fetch ---
  private async loadUser(userId: number) {
    try {
      // Simulate a fetch delay
      await new Promise((r) => setTimeout(r, 400));
      // Fake user name based on ID
      const userName = `User #${userId}`;
      this.setState({ userName, loading: false });
    } catch (e: any) {
      this.setState({ error: e?.message ?? 'Failed to load', loading: false });
    }
  }

  // --- UI events ---
  addMessage = () => {
    this.setState((s) => ({
      messages: [...s.messages, `Tick ${s.tick}: New message`],
    }));
  };

  resetTimer = () => {
    this.setState({ tick: 0 });
  };

  // --- render ---
  render() {
    const { loading, error, userName, tick, messages } = this.state;

    return (
      <div style={{ fontFamily: 'sans-serif', padding: 16, maxWidth: 520 }}>
        <h1>Dashboard</h1>

        <section style={{ marginBottom: 12 }}>
          <div>
            <strong>Current user:</strong>{' '}
            {loading ? 'Loading…' : error ? <span style={{ color: 'crimson' }}>{error}</span> : userName}
          </div>
          <div>
            <strong>Uptime:</strong> {tick}s{' '}
            <button onClick={this.resetTimer} style={{ marginLeft: 8 }}>
              Reset
            </button>
          </div>
        </section>

        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h2 style={{ margin: 0 }}>Messages</h2>
            <button onClick={this.addMessage}>Add message</button>
          </div>

          <div
            ref={this.listRef}
            style={{
              marginTop: 8,
              border: '1px solid #ddd',
              borderRadius: 6,
              padding: 8,
              maxHeight: 180,
              overflow: 'auto',
              background: '#fafafa',
            }}
          >
            {messages.map((m, i) => (
              <div key={i} style={{ padding: '6px 4px', borderBottom: '1px solid #eee' }}>
                {m}
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }
}
export default MyComponent;
