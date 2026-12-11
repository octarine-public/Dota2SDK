// AUTO-GENERATED - do not edit.
/**
 * The rolling globe sideshow's own rules: how the balls the heroes ride roll, how the drops they
 * catch fall (`DarkCarnivalSDK.RollingGlobeDrops`) and how its gusts blow
 * (`DarkCarnivalSDK.RollingGlobeWind`). A pushed ball's velocity closes on {@link BallMoveSpeed}
 * toward where it is pushed at {@link RollingDrag} per second, an unpushed one loses
 * {@link CoastDrag} of it per second, and a gust carries the ball on top of it.
 */
declare class dark_carnival_rolling_globe_arena extends Ability {
	/** The speed a pushed ball rolls up to. */
	public get BallMoveSpeed(): number
	/** The share of the gap to its pushed velocity a ball closes per second. */
	public get RollingDrag(): number
	/** The share of its velocity an unpushed ball loses per second. */
	public get CoastDrag(): number
	/** How near the spot it is pushed to a ball stops being pushed. */
	public get ArriveRadius(): number
	/** The height a drop falls to before a hero can catch it. */
	public get CatchHeight(): number
	/** How near a drop a hero on a ball catches it. */
	public get CatchRadius(): number
	/** How far from where it lands a bomb reaches. */
	public get BombRadius(): number
	/** The shortest wait, in seconds, from the start or the end of a gust to the next. */
	public get WindIntervalMin(): number
	/** The longest wait, in seconds, from the start or the end of a gust to the next. */
	public get WindIntervalMax(): number
	/** How fast a gust carries the balls at its full strength. */
	public get WindSpeed(): number
	/** How fast the gust that blows as the round ends carries the balls, until the riders are off. */
	public get FinalWindSpeed(): number
	/** How long a gust blows, in seconds. */
	public get WindDuration(): number
	/** The least share of a gust's speed a coin or a bomb is carried at; each drop draws its own. */
	public get WindScaleMin(): number
	/** The most share of a gust's speed a coin or a bomb is carried at; each drop draws its own. */
	public get WindScaleMax(): number
}
