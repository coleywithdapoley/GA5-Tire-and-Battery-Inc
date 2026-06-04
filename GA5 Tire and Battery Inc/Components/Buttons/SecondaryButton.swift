//
//  SecondaryButton.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct SecondaryButton: View {
    let title: String
    let systemImageName: String?
    let action: () -> Void

    init(_ title: String, systemImageName: String? = nil, action: @escaping () -> Void) {
        self.title = title
        self.systemImageName = systemImageName
        self.action = action
    }

    var body: some View {
        Button(action: action) {
            HStack(spacing: Spacing.sm) {
                if let systemImageName {
                    Image(systemName: systemImageName)
                }
                Text(title)
                    .font(.appButton)
            }
            .frame(maxWidth: .infinity, minHeight: AppTheme.Layout.buttonMinHeight)
            .foregroundStyle(Color.primary)
            .background(Color.surfaceElevated)
            .overlay(
                RoundedRectangle(cornerRadius: AppRadius.md)
                    .stroke(Color.secondary.opacity(0.35), lineWidth: 1)
            )
            .clipShape(RoundedRectangle(cornerRadius: AppRadius.md))
        }
        .buttonStyle(.plain)
    }
}

#Preview {
    SecondaryButton("Get Directions", systemImageName: "map.fill") {}
        .padding()
}
