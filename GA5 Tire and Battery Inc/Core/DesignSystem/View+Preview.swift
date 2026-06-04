//
//  View+Preview.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

extension View {
    /// Standard preview setup: sample tab router + accent tint.
    func previewAppShell() -> some View {
        self
            .environmentObject(AppTabRouter())
            .tint(Color.accent)
    }
}
