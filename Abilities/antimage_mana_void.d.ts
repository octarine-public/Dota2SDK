// AUTO-GENERATED - do not edit.
declare class antimage_mana_void extends Ability implements INuke {
	public IsNuke(): this is INuke
	/**
	 * Its damage grows with the mana the target lacks: what it is for is the kill. At a target with
	 * full mana it deals none and only stuns, for about 0.3 s.
	 */
	public get IsFinisher(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	public GetRawDamage(target: Unit): number
}
