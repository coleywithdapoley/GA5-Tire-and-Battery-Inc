//
//  ServicesView.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct ServicesView: View {
    @StateObject private var viewModel: ServicesViewModel
    @EnvironmentObject private var tabRouter: AppTabRouter

    @MainActor
    init(viewModel: ServicesViewModel? = nil) {
        _viewModel = StateObject(wrappedValue: viewModel ?? ServicesViewModel())
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: Spacing.lg) {
                    SectionHeader(
                        title: AppCopy.ourServices,
                        subtitle: viewModel.introLine
                    )

                    VStack(spacing: Spacing.md) {
                        ForEach(viewModel.services) { service in
                            ServiceCardView(service: service) {
                                tabRouter.openRequestService()
                            }
                        }
                    }

                    ServicesHelpSection(onCallForHelp: viewModel.callForHelp)
                }
                .padding(Spacing.spacingMD)
            }
            .appScreenBackground()
            .navigationTitle("Services")
            .navigationBarTitleDisplayMode(.large)
            .alert(
                AppCopy.alertUnableToComplete,
                isPresented: Binding(
                    get: { viewModel.alertMessage != nil },
                    set: { if !$0 { viewModel.alertMessage = nil } }
                )
            ) {
                Button(AppCopy.alertOK, role: .cancel) { viewModel.alertMessage = nil }
            } message: {
                Text(viewModel.alertMessage ?? "")
            }
        }
    }
}

#Preview {
    ServicesView(viewModel: .preview)
        .previewAppShell()
}
