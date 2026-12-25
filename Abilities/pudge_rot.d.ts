// AUTO-GENERATED - do not edit.
declare class pudge_rot extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * Rot burns the units within `rot_radius` while it is on: `rot_damage` a second over each
	 * `rot_tick`, the first as it turns on or the unit comes in. Each later tick lands on the first frame once its
	 * interval has passed, as its debuff thinks every frame. A unit that walks out burns on for
	 * half a second, its debuff's linger, which is not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
