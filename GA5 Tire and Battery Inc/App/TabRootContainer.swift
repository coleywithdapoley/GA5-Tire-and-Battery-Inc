//
//  TabRootContainer.swift
//  GA5 Tire and Battery Inc
//
//  Wraps each tab’s root screen. Add per-tab modifiers here later (badges, toolbars).
//

import SwiftUI

struct TabRootContainer<Content: View>: View {
    @ViewBuilder let content: () -> Content

    var body: some View {
        content()
    }
}
