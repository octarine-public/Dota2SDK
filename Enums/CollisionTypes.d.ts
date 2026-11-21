// AUTO-GENERATED - do not edit.
/**
 * The kinds `CollisionFlag` gives as bits, numbered 0 to 5 instead. No SDK member holds or takes
 * one: abilities give `CollisionFlag`.
 */
declare const enum CollisionTypes {
	None = 0,
	Creeps = 1,
	Heroes = 2,
	Units = 3,
	Runes = 4,
	Trees = 5
}
/**
 * Whose units a projectile stops at, against its caster's team (`Ability.CollisionTeam`):
 * enemies, allies or both (`All`); `None` stops at no unit.
 */
declare const enum CollisionTeam {
	None = 0,
	Enemy = 1,
	Ally = 2,
	All = 3
}
