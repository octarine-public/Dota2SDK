// AUTO-GENERATED - do not edit.
/**
 * Walrus Punch on Tusk: his next attack off its cooldown deals `bonus_damage` more, a critical strike
 * of `crit_multiplier` percent, and throws the unit up, stunned, for `air_time`; with his talent any
 * other may do the same. The game does not tell of a punch cast by hand before its swing begins.
 */
declare class modifier_tusk_walrus_punch extends Modifier {
	/**
	 * Game time, in seconds, the swing its parent began last reaches its attack point:
	 * `GameState.RawGameTime` plus its `AttackPoint` as a gesture of an attack, a run or its
	 * fourth ability starts, and 0 again once its activity turns to another before then. Stays 0
	 * on a parent that is no hero, or an illusion that is not strong.
	 */
	public LastUpdateAnimationInternal: number
	/**
	 * Whether game time is still before `LastUpdateAnimationInternal`: while it is, the punch's
	 * damage and crit count on its parent's attack as they do with autocast on.
	 */
	public get IsAnimation(): boolean
	/** The punch rides one attack a cooldown, so each swing ahead is read on its own. */
	public get CountsHits(): boolean
	/** `air_time` on a swing that carries the punch or may. */
	public SwingStun(target: Unit): number
	/**
	 * The punch no animation tells of: of `proc_chance` on any swing with the talent, and with autocast
	 * off one an enemy may cast by hand on the first of his swings at a hero that finds it ready.
	 */
	public SwingProc(target: Unit, started: boolean, out: ISwingProc): boolean
	public get IsPurgable(): boolean
}
