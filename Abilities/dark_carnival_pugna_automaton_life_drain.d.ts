// AUTO-GENERATED - do not edit.
/**
 * The Pugna automaton's Life Drain: a channel at a unit that drains it every `tick_rate`, the
 * first that long after the drain takes hold, by `ramp_start_damage` a second, rising by
 * `ramp_step_damage` for each whole second it has held, to `ramp_max_damage`. From the second tick
 * on it breaks as the unit's middle gets farther than its cast range and `drain_buffer` from the
 * automaton's. It reaches `PredictionSDK.Threats` as that tether (`ThreatTether`): a field round
 * the automaton only the drained unit is held in, its ticks landing while the unit stays in it.
 */
declare class dark_carnival_pugna_automaton_life_drain extends Ability {
	/** The channel is the tether: its ticks land while it holds, none as it ends. */
	public get ChannelLands(): boolean
	/** The drain breaks past its cast range and `drain_buffer`, from the automaton's middle to the unit's. */
	public TetherRangeOf(): number
	/** A tick every `tick_rate` for the channel, each a `tick_rate` share of the damage a second it has risen to by then. */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
