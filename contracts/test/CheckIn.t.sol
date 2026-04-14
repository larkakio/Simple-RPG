// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {CheckIn} from "../src/CheckIn.sol";

contract CheckInTest is Test {
    CheckIn internal c;
    address internal alice = address(0xA11ce);

    function setUp() public {
        c = new CheckIn();
    }

    function test_RevertWhen_ValueSent() public {
        vm.expectRevert(CheckIn.NoEthAllowed.selector);
        c.checkIn{value: 1 wei}();
    }

    function test_CheckIn_OncePerDay() public {
        vm.startPrank(alice);
        uint256 day0 = block.timestamp / 86400;
        c.checkIn();
        assertEq(c.lastCheckDayPlusOne(alice), day0 + 1);
        assertEq(c.streakDays(alice), 1);

        vm.expectRevert(CheckIn.AlreadyCheckedInToday.selector);
        c.checkIn();
        vm.stopPrank();
    }

    function test_Streak_ConsecutiveDays() public {
        vm.startPrank(alice);
        c.checkIn();
        assertEq(c.streakDays(alice), 1);

        vm.warp(block.timestamp + 86400);
        c.checkIn();
        assertEq(c.streakDays(alice), 2);

        vm.warp(block.timestamp + 86400);
        c.checkIn();
        assertEq(c.streakDays(alice), 3);
        vm.stopPrank();
    }

    function test_Streak_BreaksIfSkipDay() public {
        vm.startPrank(alice);
        c.checkIn();
        vm.warp(block.timestamp + 3 * 86400);
        c.checkIn();
        assertEq(c.streakDays(alice), 1);
        vm.stopPrank();
    }

    function test_DayZero_FirstCheckIn() public {
        vm.warp(100);
        vm.startPrank(alice);
        c.checkIn();
        assertEq(c.lastCheckDayPlusOne(alice), 1);
        vm.stopPrank();
    }
}
